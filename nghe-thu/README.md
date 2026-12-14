# Nghe thử giọng Kokoro (không gộp vào main)

- Mô hình: `kokoro-int8-en-v0_19` (bản sherpa-onnx, int8, 134 MB) có sẵn trong thư mục app "thẻ nghe" trên máy thầy:
  `%LOCALAPPDATA%\vn.ngoclinh.thenghe\kokoro-int8-en-v0_19`.
- Chạy bằng Python 3.12 + `sherpa-onnx==1.10.46` (bản 2.x đòi lexicon, không đọc được v0.19), CPU 4 luồng. Máy có GTX 1660 Super nhưng chưa dùng GPU.
- Bản v0.19 có 11 giọng: af, af_bella, af_nicole, af_sarah, af_sky, am_adam, am_michael, bf_emma, bf_isabella, bm_george, bm_lewis.
  **Không có af_heart** (chỉ có từ Kokoro v1.0), nên dùng `af` (giọng mặc định) thay cho af_heart, kể cả bản chậm `af_c1_cham.mp3` (tốc độ 0.75).
- MP3 mono 24 kHz 40 kbps (ffmpeg). Số liệu từng file: `so-lieu.json`. Mã sinh: `sinh.py`.

Câu: c1 "I was cooking when the phone rang." · c2 "Have you ever been to Hue? Yes, I went there last summer." · c3 "neighbourhood, community, pollution, experience".
