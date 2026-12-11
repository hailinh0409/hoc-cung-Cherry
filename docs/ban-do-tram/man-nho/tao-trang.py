#!/usr/bin/env python3
"""Sinh trang HTML xem đề xuất màn nhỏ (k6..k9.md) trên điện thoại. In ra stdout."""
import html, re, sys
from pathlib import Path

D = Path(__file__).parent
DANG = {'TN': 'Trắc nghiệm', 'Đ/S': 'Đúng/sai', 'Số': 'Điền số', 'Ô': 'Nhiều ô số', 'Nối': 'Nối',
        'Xếp': 'Sắp xếp', 'Nhóm': 'Phân loại', 'Thẻ': 'Điền thẻ', 'Lỗi': 'Tìm dòng sai',
        'LCK': 'Luôn/có khi/không', 'Ước': 'Thanh trượt'}
KEO = {'Nối', 'Xếp', 'Nhóm', 'Thẻ', 'Lỗi', 'LCK', 'Ước'}


def doc(k):
    """Trả về list chương: (tên, [bài: (tên, ghi chú, [trạm: (tên, [màn])])])."""
    chuong, bai, tram = [], None, None
    for ln in (D / f'k{k}.md').read_text().splitlines():
        if ln.startswith('## '):
            chuong.append((ln[3:], []))
        elif ln.startswith('### '):
            bai = [ln[4:], '', []]
            chuong[-1][1].append(bai)
        elif ln.startswith('#### '):
            tram = (ln[5:], [])
            bai[2].append(tram)
        elif ln.startswith('- ') and tram:
            p = [x.strip() for x in ln[2:].split('|')] + ['', '', '']
            ten, dang, co, vd = p[:4]
            tram[1].append({'ten': ten.replace('🏆', '').strip(), 'cup': ten.startswith('🏆'),
                            'dang': [d.strip() for d in dang.split(',') if d.strip()],
                            'so': '🔢' in co, 'hinh': '🖼' in co, 'de': '📝' in co, 'vd': vd})
        elif ln.strip() and bai and not ln.startswith('#'):
            bai[1] += ln.strip() + ' '
    return chuong


def e(s):
    return html.escape(s, quote=False)


def man_html(m, i):
    chips = ''.join(f'<span class="c{" k" if d in KEO else ""}">{e(DANG.get(d, d))}</span>' for d in m['dang'])
    co = ('<span class="f" title="có tham số">🔢 tham số</span>' if m['so'] else '') + \
         ('<span class="f h" title="có hình">🖼 hình</span>' if m['hinh'] else '') + \
         ('<span class="f d" title="bổ sung theo đề thi">📝 sát đề</span>' if m['de'] else '')
    so = '🏆' if m['cup'] else str(i)
    return (f'<li class="m{" cup" if m["cup"] else ""}"><b class="n">{so}</b><div><div class="t">{e(m["ten"])}</div>'
            f'<div class="vd">{e(m["vd"])}</div><div class="cs">{chips}{co}</div></div></li>')


def main():
    navs = []
    khoi, tong = [], {'tram': 0, 'man': 0, 'bai': 0, 'chuong': 0}
    for k in (6, 7, 8, 9):
        for ten_c, bais in doc(k):
            tong['chuong'] += 1
            so_c = ten_c.split('.')[0].replace('Chương ', '')
            navs.append((f'k{k}-{tong["chuong"]}', f'Toán {k}' + (f' · {so_c}' if k == 9 else '')))
            sec = [f'<section id="k{k}-{tong["chuong"]}" class="kh"><h2><span class="lop">Toán {k}</span>{e(ten_c)}</h2>']
            for ten_b, ghi, trams in bais:
                tong['bai'] += 1
                note = f'<p class="ghi">{e(ghi.replace("`", ""))}</p>' if ghi else ''
                sec.append(f'<div class="bai"><h3>{e(ten_b)}</h3>{note}<div class="lt">')
                for ten_t, mans in trams:
                    tong['tram'] += 1
                    tong['man'] += sum(1 for m in mans if not m['cup'])
                    i, lis = 0, []
                    for m in mans:
                        if not m['cup']:
                            i += 1
                        lis.append(man_html(m, i))
                    sec.append(f'<article class="tr"><h4>{e(ten_t)}</h4><ol>{"".join(lis)}</ol></article>')
                sec.append('</div></div>')
            sec.append('</section>')
            khoi.append(''.join(sec))
    tpl = (D / 'trang.tpl.html').read_text()
    nav = ''.join(f'<a href="#{i}">{t}</a>' for i, t in navs)
    out = tpl.replace('{{NOIDUNG}}', '\n'.join(khoi)).replace('{{NAV}}', nav)
    for key, v in tong.items():
        out = out.replace('{{' + key + '}}', str(v))
    sys.stdout.write(out)


main()
