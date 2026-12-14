# Sinh bộ nghe thử Kokoro v1.0 (sherpa-onnx 2.x). Chạy: python sinh_v1.py <thư mục ra>
import sys, time, subprocess, os, json
import numpy as np, soundfile as sf, sherpa_onnx

M = r"D:\kokoro\kokoro-multi-lang-v1_0"
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
NAMES = ("af_alloy,af_aoede,af_bella,af_heart,af_jessica,af_kore,af_nicole,af_nova,af_river,af_sarah,af_sky,"
         "am_adam,am_echo,am_eric,am_fenrir,am_liam,am_michael,am_onyx,am_puck,am_santa,bf_alice,bf_emma,"
         "bf_isabella,bf_lily,bm_daniel,bm_fable,bm_george,bm_lewis").split(",")
SID = {v: i for i, v in enumerate(NAMES)}
CAU = {
    "c1": "I was cooking when the phone rang.",
    "c2": "Have you ever been to Hue? Yes, I went there last summer.",
    "c3": "neighbourhood, community, pollution, experience",
}


def make(lex, lang):
    cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
        kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
            model=M + r"\model.onnx", voices=M + r"\voices.bin", tokens=M + r"\tokens.txt",
            lexicon=M + "\\" + lex, data_dir=M + r"\espeak-ng-data", lang=lang),
        num_threads=4, provider="cpu"))
    return sherpa_onnx.OfflineTts(cfg)


t0 = time.time()
TTS = {"a": make("lexicon-us-en.txt", "en-us"), "b": make("lexicon-gb-en.txt", "en-gb")}
print(f"nap mo hinh {time.time()-t0:.1f}s")

GIONG = ["af_heart", "af_bella", "af_nicole", "am_michael", "am_fenrir", "am_puck",
         "bf_emma", "bf_isabella", "bm_george", "bm_fable"]
jobs = [(v, c, 1.0, "") for v in GIONG for c in CAU] + [("af_heart", "c1", 0.75, "_cham")]
rows = []
tmp = os.path.join(OUT, "_tmp.wav")
for v, c, sp, suf in jobs:
    t = time.time()
    a = TTS[v[0]].generate(CAU[c], sid=SID[v], speed=sp)
    dt = time.time() - t
    if len(a.samples) == 0:
        print("LOI", v, c); continue
    sf.write(tmp, np.array(a.samples), a.sample_rate)
    mp3 = os.path.join(OUT, f"{v}_{c}{suf}.mp3")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-ar", "24000",
                    "-b:a", "40k", mp3], check=True)
    rows.append(dict(file=os.path.basename(mp3), sinh_s=round(dt, 2),
                     dai_s=round(len(a.samples) / a.sample_rate, 2),
                     kb=round(os.path.getsize(mp3) / 1024, 1)))
    print(rows[-1])
os.remove(tmp)
json.dump(rows, open(os.path.join(OUT, "so-lieu-v1.json"), "w"), indent=1)
