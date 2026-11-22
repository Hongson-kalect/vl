"""Đọc .xlsx không cần openpyxl (zip + xml): in mỗi sheet thành văn bản (ô cách nhau bằng ' | ') -> tools/anh/xlsx_dump/<tên file>__<sheet>.txt. Dùng: python t128_xlsx_dump.py <thư mục có .xlsx>"""
import zipfile, glob, os, re, sys, xml.etree.ElementTree as ET
NS = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main', 'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
Q = lambda t: '{%s}%s' % (NS['m'], t)
def col(ref): return re.match(r'[A-Z]+', ref).group(0)
def read(f):
    z = zipfile.ZipFile(f); ss = []
    if 'xl/sharedStrings.xml' in z.namelist():
        for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si', NS): ss.append(''.join(t.text or '' for t in si.iter(Q('t'))))
    wb = ET.fromstring(z.read('xl/workbook.xml')); rels = {r.get('Id'): r.get('Target') for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}; out = []
    for sh in wb.find('m:sheets', NS):
        t = rels[sh.get('{%s}id' % NS['r'])]; p = t[1:] if t.startswith('/') else 'xl/' + t; rows = []
        for row in ET.fromstring(z.read(p)).iter(Q('row')):
            cells = []
            for c in row.findall('m:c', NS):
                v = c.find('m:v', NS); isv = c.find('m:is', NS)
                val = ss[int(v.text)] if c.get('t') == 's' and v is not None else ''.join(t.text or '' for t in isv.iter(Q('t'))) if isv is not None else (v.text if v is not None else '')
                cells.append(val.replace('\n', ' / ').strip())
            while cells and not cells[-1]: cells.pop()
            if any(cells): rows.append(cells)
        out.append((sh.get('name'), rows))
    return out
if __name__ == '__main__':
    src = sys.argv[1]; dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'xlsx_dump'); os.makedirs(dst, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(src, '*.xlsx'))):
        base = os.path.splitext(os.path.basename(f))[0]
        for name, rows in read(f):
            fn = os.path.join(dst, re.sub(r'[\\/:*?"<>|]', '_', base + '__' + name) + '.txt'); open(fn, 'w', encoding='utf-8').write('\n'.join(' | '.join(r) for r in rows)); print(os.path.basename(fn), len(rows), 'dòng', os.path.getsize(fn) // 1024, 'KB')
