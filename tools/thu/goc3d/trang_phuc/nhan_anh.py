"""python nhan_anh.py : nhận ảnh từ tp_xem.html (POST /ten.jpg, cổng 8897) lưu vào anh/ (tên bắt đầu bằng _ thì vào tai/)."""
import http.server, os, re
W = os.path.dirname(os.path.abspath(__file__))
class N(http.server.BaseHTTPRequestHandler):
    def _h(s): s.send_header('Access-Control-Allow-Origin', '*'); s.send_header('Access-Control-Allow-Headers', '*'); s.send_header('Access-Control-Allow-Private-Network', 'true')
    def do_OPTIONS(s): s.send_response(204); s._h(); s.end_headers()
    def do_POST(s):
        t = re.sub(r'[^\w.-]', '', s.path); d = s.rfile.read(int(s.headers['Content-Length'])); open(os.path.join(W, 'tai' if t[0] == '_' else 'anh', t), 'wb').write(d); s.send_response(200); s._h(); s.end_headers()
    def log_message(s, *a): pass
http.server.HTTPServer(('127.0.0.1', 8897), N).serve_forever()
