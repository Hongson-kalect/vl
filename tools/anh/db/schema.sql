-- Thanh Hà Thành: DB tạm cho bộ ghép chi tiết khuôn mặt (ảnh thủy mặc).
-- Nguyên tắc: ảnh nằm trong thư mục, DB chỉ lưu đường dẫn tương đối (so với tools/anh) + dữ liệu căn chỉnh.
-- Mở rộng: thêm loại điểm gán (slot) bằng INSERT vào face_location_types, không cần đổi cấu trúc bảng.

CREATE OR REPLACE FUNCTION touch_updated_at() RETURNS trigger AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql;

-- 1. Ảnh trong thư mục (đăng ký bằng lệnh quét; sha256 để biết file nào bị đổi)
CREATE TABLE image_assets (
  id          BIGSERIAL PRIMARY KEY,
  path        TEXT NOT NULL UNIQUE,                 -- tương đối so với tools/anh, dấu /
  kind        TEXT NOT NULL DEFAULT 'image',        -- face | detail_core | detail_shade | overlay | concept | other
  width       INT, height INT, bytes BIGINT, sha256 TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  seen_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Loại điểm gán. 'feature' = bộ phận chính, 'expression' = chấm biểu cảm (gân giận, nhăn trán, đỏ mặt...), 'accessory' = phụ kiện sau này
CREATE TABLE face_location_types (
  code        TEXT PRIMARY KEY,
  label       TEXT NOT NULL,
  category    TEXT NOT NULL CHECK (category IN ('feature', 'expression', 'accessory', 'hair', 'hairpt')),
  paired      BOOLEAN NOT NULL DEFAULT FALSE,       -- cặp đi song song (mắt): có thể giãn
  sort        INT NOT NULL DEFAULT 100,
  description TEXT,
  props       JSONB NOT NULL DEFAULT '{}'
);

-- 3. Khuôn mặt nhận (mặt không bộ phận)
CREATE TABLE faces (
  id          SERIAL PRIMARY KEY,
  code        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  asset_id    BIGINT REFERENCES image_assets(id),
  age_group   TEXT,                                 -- tre_em | thieu_nien | truong_thanh | trung_nien | gia (tuỳ bạn đặt)
  gender      TEXT,                                 -- nu | nam
  shape       TEXT,                                 -- xoan | tron | nhon | vuong | dai | kim ...
  style       TEXT NOT NULL DEFAULT 'thuy_mac',
  head_top    REAL, chin REAL, cx REAL, head_w REAL, -- số đo để co chi tiết theo bề rộng đầu
  tags        JSONB NOT NULL DEFAULT '{}',
  status      TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'rejected')),
  notes       TEXT,
  confirmed   BOOLEAN NOT NULL DEFAULT FALSE,           -- đã chốt (chỉnh xong) hay chưa chỉnh
  confirmed_at TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TRIGGER faces_touch BEFORE UPDATE ON faces FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- 4. Vị trí đích của từng loại điểm gán trên từng mặt (chữ thập đỏ). Số loại điểm gán không giới hạn.
CREATE TABLE face_slots (
  face_id     INT NOT NULL REFERENCES faces(id) ON DELETE CASCADE,
  face_location_type   TEXT NOT NULL REFERENCES face_location_types(code),
  x REAL NOT NULL, y REAL NOT NULL,
  props       JSONB NOT NULL DEFAULT '{}',          -- ví dụ {"estimated": true}, {"radius": 12}
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (face_id, face_location_type)
);
CREATE TRIGGER face_slots_touch BEFORE UPDATE ON face_slots FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- 5. Chi tiết (cặp mắt, mũi, miệng, gân giận, nếp nhăn trán...). Vài trăm dòng trở lên.
CREATE TABLE details (
  id            SERIAL PRIMARY KEY,
  face_location_type     TEXT NOT NULL REFERENCES face_location_types(code),
  name          TEXT NOT NULL,
  core_asset_id  BIGINT REFERENCES image_assets(id),   -- lớp lõi mực
  shade_asset_id BIGINT REFERENCES image_assets(id),   -- lớp bóng riêng của chi tiết (có thể trống)
  w INT, h INT,
  anchor_x REAL, anchor_y REAL,                        -- trọng tâm (chữ thập xanh), toạ độ trong ảnh chi tiết
  base_scale    REAL NOT NULL DEFAULT 1,
  expression    TEXT NOT NULL DEFAULT 'neutral',       -- neutral | cuoi | buon | gian | ngac_nhien ...
  variant_of    INT REFERENCES details(id),            -- biến thể biểu cảm của chi tiết trung tính (dùng chung điểm neo)
  source_face   TEXT,                                  -- mặt nguồn đã cắt ra
  status        TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  review_note   TEXT, reviewed_at TIMESTAMPTZ,
  confirmed     BOOLEAN NOT NULL DEFAULT FALSE,        -- đã chốt trọng tâm hay chưa chỉnh
  confirmed_at  TIMESTAMPTZ,
  tags          JSONB NOT NULL DEFAULT '{}',
  props         JSONB NOT NULL DEFAULT '{}',           -- ví dụ {"source_head_w": 304, "axis": 126, "origin": [x, y]}
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (id, face_location_type)
);
CREATE INDEX details_slot_status ON details (face_location_type, status);
CREATE TRIGGER details_touch BEFORE UPDATE ON details FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- 6. Chỉnh riêng cho cặp (chi tiết, mặt): dịch lên xuống trái phải, co, nghiêng, giãn mắt
CREATE TABLE placements (
  face_id    INT NOT NULL REFERENCES faces(id) ON DELETE CASCADE,
  detail_id  INT NOT NULL REFERENCES details(id) ON DELETE CASCADE,
  dx REAL NOT NULL DEFAULT 0, dy REAL NOT NULL DEFAULT 0,
  scale REAL NOT NULL DEFAULT 1, rotation REAL NOT NULL DEFAULT 0,
  spread REAL NOT NULL DEFAULT 0,                       -- chỉ dùng cho loại 'paired' (mắt)
  props JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (face_id, detail_id)
);
CREATE TRIGGER placements_touch BEFORE UPDATE ON placements FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- 7. Tổ hợp đã chọn: một mặt + mỗi loại điểm gán chọn tối đa 1 chi tiết (số loại không giới hạn)
CREATE TABLE combos (
  id         SERIAL PRIMARY KEY,
  face_id    INT NOT NULL REFERENCES faces(id) ON DELETE CASCADE,
  name       TEXT,
  status     TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'rejected')),
  note       TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TRIGGER combos_touch BEFORE UPDATE ON combos FOR EACH ROW EXECUTE FUNCTION touch_updated_at();
CREATE TABLE combo_items (
  combo_id   INT NOT NULL REFERENCES combos(id) ON DELETE CASCADE,
  face_location_type  TEXT NOT NULL REFERENCES face_location_types(code),
  detail_id  INT NOT NULL,
  PRIMARY KEY (combo_id, face_location_type),
  FOREIGN KEY (detail_id, face_location_type) REFERENCES details(id, face_location_type)   -- chi tiết phải đúng loại điểm gán
);

-- 8. Lịch sử mỗi lần lưu (để hoàn tác / xem lại)
CREATE TABLE history (
  id        BIGSERIAL PRIMARY KEY,
  entity    TEXT NOT NULL, entity_id TEXT NOT NULL, action TEXT NOT NULL,
  data      JSONB, at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX history_entity ON history (entity, entity_id, at DESC);

-- Dữ liệu khởi tạo: các loại điểm gán. Thêm loại mới = INSERT một dòng.
INSERT INTO face_location_types (code, label, category, paired, sort, description) VALUES
  ('eyes',             'Cặp mắt + mày',        'feature',    TRUE,  10, 'Hai mắt đi song song, có thể giãn / kéo lên xuống'),
  ('nose',             'Mũi',                  'feature',    FALSE, 20, 'Neo ở chóp mũi (giữa hai lỗ mũi); gồm sống mũi và bóng sống mũi'),
  ('mouth',            'Miệng',                'feature',    FALSE, 30, 'Neo ở trung điểm hai khoé môi (lấy từ bản trung tính cho biểu cảm)'),
  ('forehead_wrinkle', 'Nếp nhăn trán',        'expression', FALSE, 110, 'Vùng nhăn ở trán khi cau mày, ngạc nhiên'),
  ('brow_furrow',      'Rãnh giữa hai mày',    'expression', FALSE, 120, 'Nếp cau giữa hai lông mày'),
  ('anger_vein_forehead', 'Gân giận (trán)',   'expression', FALSE, 130, 'Gân nổi ở trán/thái dương khi tức giận'),
  ('anger_vein_chin',  'Gân giận (cằm/hàm)',   'expression', FALSE, 140, 'Gân nổi ở cằm, hàm khi nghiến răng'),
  ('cheek_blush',      'Đỏ mặt (má)',          'expression', TRUE,  150, 'Ửng đỏ hai má, đi cặp đối xứng'),
  ('eye_bag',          'Bọng / quầng mắt',     'expression', TRUE,  160, 'Bọng mắt, quầng thâm'),
  ('nasolabial',       'Rãnh mũi-má',          'expression', TRUE,  170, 'Rãnh hai bên mũi xuống khoé môi'),
  ('sweat',            'Mồ hôi',               'expression', FALSE, 180, 'Giọt mồ hôi trán / thái dương');

-- Tiện xem
CREATE VIEW v_details_ok AS SELECT * FROM details WHERE status = 'approved';
CREATE VIEW v_combo_full AS
  SELECT c.id AS combo_id, c.name, c.status, f.code AS face, ci.face_location_type, d.id AS detail_id, d.name AS detail_name
  FROM combos c JOIN faces f ON f.id = c.face_id LEFT JOIN combo_items ci ON ci.combo_id = c.id LEFT JOIN details d ON d.id = ci.detail_id;
