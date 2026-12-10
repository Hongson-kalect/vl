"""Nhận khung PNG từ trang thu_tran_3d/render_de.html: python tools/thu/hy3d/nhan_khung.py <thư_mục_ra>  (cổng 8899, /xong để thoát)"""
import sys, os, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
D = sys.argv[1]; os.makedirs(D, exist_ok=True)
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def dau(self):
        self.send_response(200); self.send_header('Access-Control-Allow-Origin', '*'); self.send_header('Access-Control-Allow-Headers', '*'); self.send_header('Access-Control-Allow-Private-Network', 'true'); self.end_headers()
    def do_OPTIONS(self): self.dau()
    def do_POST(self):
        b = self.rfile.read(int(self.headers.get('Content-Length', 0)))
        if self.path == '/xong': self.dau(); threading.Thread(target=self.server.shutdown).start(); return
        open(os.path.join(D, self.path.split('=')[1]), 'wb').write(b); self.dau()
ThreadingHTTPServer(('127.0.0.1', 8899), H).serve_forever(); print('xong', len(os.listdir(D)))
