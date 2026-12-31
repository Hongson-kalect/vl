# Máy chủ tĩnh cho thu_tran_3d, KHÔNG cho trình duyệt (kể cả điện thoại) lưu đệm — sửa hình / mã là tải lại thấy ngay.
import functools, json, os, re, shutil, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
class H(SimpleHTTPRequestHandler):
    def do_POST(self):
        # Nút "Lưu" của trang kéo xương: chỉ ghi đúng MỘT file (bản cũ giữ ở .bak). Header X-Luu chặn trang web lạ gửi chéo.
        n = int(self.headers.get('Content-Length') or 0)
        if self.path not in ('/luu', '/luu_combo', '/luu_nan') or self.headers.get('X-Luu') != '1' or not 1 < n < 2_000_000: return self.send_error(403)
        try: d = json.loads(self.rfile.read(n))
        except ValueError: return self.send_error(400)
        if self.path == '/luu_combo':                         # combo tự ghép trên combo.html
            if not isinstance(d, list): return self.send_error(400)
            f = os.path.join(goc, 'xuong2n', 'combo_luu.json')
        elif self.path == '/luu_nan':                         # bản nắn trên nan_dang.html: mỗi đòn một file, mọi trình duyệt đọc chung
            if not isinstance(d, dict) or not re.fullmatch(r'[a-z0-9_]{1,60}', str(d.get('id'))) or not isinstance(d.get('sua'), list): return self.send_error(400)
            f = os.path.join(goc, 'nan', 'luu', d['id'] + '.json'); cu = os.path.join(goc, 'nan', 'luu', 'cu'); os.makedirs(cu, exist_ok=True)
            if os.path.exists(f): shutil.copy(f, os.path.join(cu, '%s_%d.json' % (d['id'], os.path.getmtime(f))))   # mỗi lần lưu giữ lại bản trước
        else:
            if not isinstance(d, dict) or set(d) - {'DONG', 'DUNG', 'THE', 'THICH'}: return self.send_error(400)
            f = os.path.join(goc, 'xuong2n', 'dong_tac.json')
        if os.path.exists(f): shutil.copy(f, f + '.bak')
        with open(f, 'w', encoding='utf-8') as ra: json.dump(d, ra, ensure_ascii=False, indent=1)
        self.send_response(204); self.end_headers()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def send_head(self):                      # bỏ If-Modified-Since để bản lưu cũ không bị trả 304
        del self.headers['If-Modified-Since']
        return super().send_head()
goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'thu_tran_3d')
ThreadingHTTPServer(('', int(sys.argv[1]) if len(sys.argv) > 1 else 8813), functools.partial(H, directory=goc)).serve_forever()
