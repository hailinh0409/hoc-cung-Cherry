# Bộ ảnh Cherry 15 biểu cảm (thầy vẽ bằng Codex: 7 ảnh gửi 30/11–01/12/2026, 8 ảnh thầy duyệt 02/12/2026). Ảnh gốc 1254 px: assets/cherry/<tên>.webp
#   python scripts/cherry-anh.py   -> public/cherry/<tên>.webp (300 px, ~16 KB mỗi ảnh)
# App KHÔNG nhúng ảnh vào trang (thầy dặn 01/12: app phải nhẹ). Máy tải ảnh riêng khi cần, rồi nhớ đệm (public/sw.js).
# Bản xem thử artifact (scripts/build-artifact.mjs) tự nhúng các file này dạng data URI vì artifact chỉ có một trang.
# Đổi ảnh: thay file gốc, chạy lại lệnh này, tăng CHERRY_V trong client/art.js để máy học sinh tải ảnh mới.
# Vai của từng biểu cảm (chatMood trong client/chat.js):
#   chao: vẫy tay · khen: giơ ngón cái · y-tuong: bóng đèn · suy-nghi: tay chống cằm
#   dong-vien: mỉm cười chắp tay · vui: hai tay giơ cao · ngac-nhien: hai tay ôm má
#   buon-tiec: tay chống má tiếc · co-len: hai nắm tay cổ vũ · an-mung: giơ tay, pháo giấy · chi-tay: chìa tay chỉ
#   thi-tham: nháy mắt che miệng · doc-sach: ôm sách · hoi-hop: chắp tay, giọt mồ hôi · tam-biet: vẫy tay, mắt cười
import pathlib
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
NAMES = ['chao', 'khen', 'y-tuong', 'suy-nghi', 'dong-vien', 'vui', 'ngac-nhien',
         'buon-tiec', 'co-len', 'an-mung', 'chi-tay', 'thi-tham', 'doc-sach', 'hoi-hop', 'tam-biet']
out = root / 'public' / 'cherry'; out.mkdir(parents=True, exist_ok=True)
total = 0
for n in NAMES:
    im = Image.open(root / 'assets' / 'cherry' / f'{n}.webp').convert('RGBA').resize((300, 300), Image.LANCZOS)
    im.save(out / f'{n}.webp', 'WEBP', quality=78, method=6)
    total += (out / f'{n}.webp').stat().st_size
print('public/cherry:', len(NAMES), 'ảnh,', total // 1024, 'KB')
