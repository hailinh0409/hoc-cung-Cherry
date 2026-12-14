# Sinh file âm bài nghe Tiếng Anh (14/12/2026) bằng Kokoro v1.0 qua sherpa-onnx, chạy trên máy thầy.
#   python scripts/sinh_nghe.py nghe-can-sinh.json public/nghe [thư mục mô hình]
# Danh sách việc do scripts/sinh-nghe.mjs tạo. Mỗi việc ra một file <mã>.mp3 (mono 24 kHz, 40 kbps);
# hội thoại ghép các lượt, nghỉ 0,45 giây giữa hai lượt. Cần: sherpa-onnx 2.x, numpy, soundfile, ffmpeg.
import sys, os, json, subprocess, tempfile, time
import numpy as np, soundfile as sf, sherpa_onnx

VIEC, OUT = sys.argv[1], sys.argv[2]
M = sys.argv[3] if len(sys.argv) > 3 else r"D:\kokoro\kokoro-multi-lang-v1_0"
NAMES = ("af_alloy,af_aoede,af_bella,af_heart,af_jessica,af_kore,af_nicole,af_nova,af_river,af_sarah,af_sky,"
         "am_adam,am_echo,am_eric,am_fenrir,am_liam,am_michael,am_onyx,am_puck,am_santa,bf_alice,bf_emma,"
         "bf_isabella,bf_lily,bm_daniel,bm_fable,bm_george,bm_lewis").split(",")
SID = {v: i for i, v in enumerate(NAMES)}
P = lambda f: os.path.join(M, f)
viec = json.load(open(VIEC, encoding="utf-8"))

# Từ điển phát âm của sherpa-onnx thiếu nhiều dạng chia (explored, lived, animals…) và tên riêng (Nga, Sa Pa, Tre);
# từ thiếu bị BỎ QUA không đọc. Nên tìm trước các từ thiếu, phiên âm bằng misaki (bộ phiên âm gốc của Kokoro,
# tên riêng lạ thì nhờ espeak; số như 2018 cũng bị bỏ nên phiên âm luôn) rồi nạp thêm một từ điển phụ. Cần: pip install "misaki[en]".
import re
LEX = P("lexicon-us-en.txt")
co = set(l.split(" ", 1)[0] for l in open(LEX, encoding="utf-8") if l.strip())
kitu = set(l.rsplit(" ", 1)[0] for l in open(P("tokens.txt"), encoding="utf-8") if l.strip())
from misaki import en, espeak
g2p = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))
# Từ đồng tự khác âm (thầy báo 14/12: "We live on…" bị đọc /laɪv/): từ điển sherpa-onnx chỉ có MỘT cách đọc cho mỗi từ,
# không xét ngữ cảnh. misaki phiên âm cả câu (có từ loại) nên đọc đúng live/lɪv/ (động từ) và live/laɪv/ (tính từ),
# read hiện tại/quá khứ, close /z/ hay /s/, use danh từ/động từ… Thay các từ này bằng một từ giả (zq…) mang đúng phiên âm.
DONG_TU = set("""live lives read close closes closed use used uses wind winds tear tears lead leads wound minute minutes
record records present presents object objects content desert deserts row rows bow bows does bass refuse permit
increase increases decrease excuse excuses separate conduct project projects produce house houses polish""".split())
phu_tu = {}
def doi(c):
    ra = []
    for t in g2p(c)[1]:
        w = t.text
        if w.lower() in DONG_TU and t.phonemes:
            pa = [x for x in t.phonemes if x in kitu]
            gia = "zq" + w.lower() + "".join(chr(97 + ord(x) % 26) for x in "".join(pa))
            phu_tu[gia] = pa
            w = gia
        ra.append(w + (t.whitespace or ""))
    return "".join(ra).strip()
for v in viec:
    for l in v["luot"]:
        # Lượt dài (lời kể ~140 từ) đọc một lần dễ bị cắt hoặc đọc vội: chia theo câu (. ! ?), nghỉ 0,3 giây giữa câu.
        l["cs"] = [doi(x) for x in re.split(r"(?<=[.!?])\s+", l["t"].strip()) if x]
thieu = sorted({w.lower() for v in viec for l in v["luot"] for c in l["cs"] for w in re.findall(r"[A-Za-z0-9][A-Za-z0-9']*", c)} - co - set(phu_tu))
phu = os.path.join(tempfile.gettempdir(), "kokoro-lexicon-phu.txt")
with open(phu, "w", encoding="utf-8") as f:
    for w in thieu:
        pa = [c for c in g2p(w)[0] if c in kitu]
        if not pa:
            raise SystemExit("Không phiên âm được: " + w)
        f.write(w + " " + " ".join(pa) + "\n")
        print(f"từ thiếu: {w} -> {''.join(pa)}")
    for w, pa in phu_tu.items():
        f.write(w + " " + " ".join(pa) + "\n")
        print(f"đồng tự khác âm: {w} -> {''.join(pa)}")
lex = LEX + "," + phu

tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
        model=P("model.onnx"), voices=P("voices.bin"), tokens=P("tokens.txt"),
        lexicon=lex, data_dir=P("espeak-ng-data"), lang="en-us"),
    num_threads=4, provider="cpu")))
os.makedirs(OUT, exist_ok=True)
t0 = time.time()
for n, v in enumerate(viec, 1):
    am, sr = [], 24000
    for k, l in enumerate(v["luot"]):
        if k: am.append(np.zeros(int(sr * 0.45), dtype=np.float32))
        for j, c in enumerate(l["cs"]):
            a = tts.generate(c, sid=SID[l["giong"]], speed=1.0)
            if not len(a.samples):
                raise SystemExit("Không đọc được: " + c)
            sr = a.sample_rate
            if j: am.append(np.zeros(int(sr * 0.3), dtype=np.float32))
            am.append(np.array(a.samples, dtype=np.float32))
    am.insert(0, np.zeros(int(sr * 0.12), dtype=np.float32))
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f: tmp = f.name
    sf.write(tmp, np.concatenate(am), sr)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-ar", "24000", "-b:a", "40k",
                    os.path.join(OUT, v["ma"] + ".mp3")], check=True)
    os.remove(tmp)
    print(f"{n}/{len(viec)} {v['ma']} {v['cau'][:60]}")
print(f"Xong {len(viec)} file trong {time.time() - t0:.0f} giây")
