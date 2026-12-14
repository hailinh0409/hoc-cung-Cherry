# Nghe thử Kokoro v1.0 (không gộp vào main)

- Mô hình: `kokoro-multi-lang-v1_0` (bản đầy đủ fp32, 384 MB) từ github.com/k2-fsa/sherpa-onnx, tag `tts-models`. Tải về máy thầy ở `D:\kokoro\kokoro-multi-lang-v1_0`.
- Có 54 giọng, trong đó 28 giọng tiếng Anh: 11 af, 9 am, 4 bf, 4 bm. Có af_heart.
- Bản v1_1 mới hơn là bản tiếng Trung (Kokoro-82M-v1.1-zh) và không có các giọng af_heart, am_*, bm_*, nên không dùng.
- Chạy bằng `sherpa-onnx 2.0.4`, Python 3.12, CPU 4 luồng. Giọng Mỹ dùng `lexicon-us-en.txt` + en-us, giọng Anh dùng `lexicon-gb-en.txt` + en-gb.
- MP3 mono 24 kHz 40 kbps. Số liệu từng file: `so-lieu-v1.json`. Mã sinh: `sinh_v1.py`.
