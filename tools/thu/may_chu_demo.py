# Máy chủ tĩnh cho demo/ (chỉ đọc). Khác `python -m http.server`: hàng chờ dài (trang nạp hơn 220 file một lúc, hàng chờ mặc định 5 làm rơi vài file khi máy bận),
# và bắt trình duyệt hỏi lại mỗi lần tải để không dùng nhầm file cũ (file không đổi thì trả 304, vẫn nhanh).
import functools, os, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
class H(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'   # dùng lại kết nối: vài kết nối cho cả trang thay vì mỗi file một kết nối (Windows báo hết bộ đệm mạng)
    timeout = 30
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()
    def log_message(self, *a): pass
class M(ThreadingHTTPServer):
    request_queue_size = 256
goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'demo')
M(('', int(sys.argv[1]) if len(sys.argv) > 1 else 8810), functools.partial(H, directory=goc)).serve_forever()
