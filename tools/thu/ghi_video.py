# Ghi video bản thử xương: python tools/thu/ghi_video.py <thư_mục_khung_tạm> <ra.mp4>, rồi trong console trang xuong2.html chạy:
#   await import("/xuong2_ghi.js")   (chỉ nghe 127.0.0.1:8899; nhận đủ khung thì ffmpeg nén rồi thoát)
import sys, os, subprocess, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
D, RA = sys.argv[1], sys.argv[2]
CO = sys.argv[3] if len(sys.argv) > 3 else '880:560'
os.makedirs(D, exist_ok=True)
for f in os.listdir(D): os.remove(os.path.join(D, f))
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def dau(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', 'http://localhost:8813')
        self.send_header('Access-Control-Allow-Headers', 'content-type')
        self.send_header('Access-Control-Allow-Private-Network', 'true')
        self.end_headers()
    def do_OPTIONS(self): self.dau()
    def do_POST(self):
        b = self.rfile.read(int(self.headers.get('Content-Length', 0)))
        if self.path == '/xong':
            self.dau(); threading.Thread(target=self.server.shutdown).start(); return
        i = int(self.path.split('=')[1])
        open(os.path.join(D, '%05d.jpg' % i), 'wb').write(b); self.dau()
s = ThreadingHTTPServer(('127.0.0.1', 8899), H); s.serve_forever()
print('khung', len(os.listdir(D)))
r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', sys.argv[4] if len(sys.argv) > 4 else '30', '-i', os.path.join(D, '%05d.jpg'), '-vf', 'scale=' + CO + ':in_range=pc:out_range=tv,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-profile:v', 'baseline', '-crf', '25', '-movflags', '+faststart', RA])
print('ffmpeg', r.returncode, os.path.getsize(RA) // 1000, 'KB')
