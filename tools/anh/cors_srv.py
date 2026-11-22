"""Máy chủ cục bộ có CORS để trang Gemini (trình duyệt tích hợp) tải ảnh vào và gửi ảnh kết quả về. GET /f/<path trong hair_lib/>; POST /save/<tên> lưu vào hair_lib/gemini_out/."""
import http.server, os, urllib.parse
D = os.path.dirname(os.path.abspath(__file__)) + '/hair_lib'; OUT = D + '/gemini_out'; os.makedirs(OUT, exist_ok=True)
class H(http.server.BaseHTTPRequestHandler):
    def _c(self):
        self.send_header('Access-Control-Allow-Origin', '*'); self.send_header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS'); self.send_header('Access-Control-Allow-Headers', '*'); self.send_header('Access-Control-Allow-Private-Network', 'true')
    def do_OPTIONS(self): self.send_response(204); self._c(); self.end_headers()
    def do_GET(self):
        p = urllib.parse.unquote(self.path)
        f = os.path.join(D, p[3:]) if p.startswith('/f/') else None
        if not f or not os.path.isfile(f): self.send_response(404); self._c(); self.end_headers(); return
        b = open(f, 'rb').read(); self.send_response(200); self._c(); self.send_header('Content-Type', 'image/png'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_POST(self):
        p = urllib.parse.unquote(self.path)
        if p.startswith('/save/'):
            b = self.rfile.read(int(self.headers.get('Content-Length', 0))); open(os.path.join(OUT, os.path.basename(p[6:])), 'wb').write(b); self.send_response(200); self._c(); self.end_headers(); self.wfile.write(b'ok')
        else: self.send_response(404); self._c(); self.end_headers()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', 8791), H).serve_forever()
