# Dựng một đòn (đọc QUY-TRINH-DON.md trước). Chạy trong thư mục này, <mẫu> là tên thư mục trong ../../tai
#   bash lam.sh que  <id> <mẫu>             bảng mốc -> dáng que + soát góc (10 giây). Xem tai/<mẫu>/lam/que.jpg
#   bash lam.sh ghep <id> <mẫu> [khung,..]  ghép bằng mink, chụp, đo, dựng video (4 đến 6 phút, chạy nền). Xem lam/soi_to.jpg, lam/mink/soi.jpg, <id>.mp4
export PYTHONIOENCODING=utf-8 GOC=D:/Code/Game/thu_tran_3d KM= ; T=D:/Code/Game/tools/thu/goc3d/tai/$3; R=$T/lam; mkdir -p $R
if [ "$1" = que ]; then
  python mau/$2.py && python chuan_nom.py $2 $R && python soat_delta.py $R/nom.json
  F=$(python -c "import json;n=len(json.load(open('$R/nom.json'))['k']);print(','.join(str(round(i*(n-1)/15)) for i in range(16)))"); python ve_que.py $R/nom.json $R/que.jpg $F phai; echo "xem $R/que.jpg, khung $F"
else
  python mau/$2.py && python chuan_nom.py $2 $R >/dev/null && bash ghep_mink.sh $2 $R 2>&1 | tail -8 | cut -c1-430
  DOAN=5 bash quay.sh $2 $R/mink >/dev/null 2>&1
  F=${4:-$(python -c "import json;n=len(json.load(open('$R/nom.json'))['k']);print(','.join(str(round((i+.5)*n/8)) for i in range(8)))")}
  python xem_khung.py $R/mink $R/soi_to.jpg $F; python vid_mau.py $2 $R/mink $T $T/$2.mp4; echo "xem $R/soi_to.jpg (khung $F), $R/mink/soi.jpg; video $T/$2.mp4"
fi
