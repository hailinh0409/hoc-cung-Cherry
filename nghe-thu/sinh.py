import sys, time, subprocess, os, json
import numpy as np, soundfile as sf, sherpa_onnx

M = r"C:\Users\Gigabyte\AppData\Local\vn.ngoclinh.thenghe\kokoro-int8-en-v0_19"
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
VOICES = ["af", "af_bella", "af_nicole", "af_sarah", "af_sky", "am_adam", "am_michael",
          "bf_emma", "bf_isabella", "bm_george", "bm_lewis"]
SID = {v: i for i, v in enumerate(VOICES)}
CAU = {
    "c1": "I was cooking when the phone rang.",
    "c2": "Have you ever been to Hue? Yes, I went there last summer.",
    "c3": "neighbourhood, community, pollution, experience",
}
cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
        model=M + r"\model.int8.onnx", voices=M + r"\voices.bin",
        tokens=M + r"\tokens.txt", data_dir=M + r"\espeak-ng-data"),
    num_threads=4, provider="cpu"))
t0 = time.time(); tts = sherpa_onnx.OfflineTts(cfg); print(f"nap mo hinh {time.time()-t0:.1f}s")
print("so giong:", tts.num_speakers)

jobs = [(v, c, 1.0, "") for v in ["af", "af_bella", "am_michael", "am_adam", "bf_emma", "bm_george"] for c in CAU]
jobs.append(("af", "c1", 0.75, "_cham"))
rows = []
for v, c, sp, suf in jobs:
    t = time.time()
    a = tts.generate(CAU[c], sid=SID[v], speed=sp)
    dt = time.time() - t
    wav = os.path.join(OUT, "_tmp.wav")
    sf.write(wav, np.array(a.samples), a.sample_rate)
    mp3 = os.path.join(OUT, f"{v}_{c}{suf}.mp3")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-ac", "1", "-ar", "24000",
                    "-b:a", "40k", mp3], check=True)
    dur = len(a.samples) / a.sample_rate
    rows.append(dict(file=os.path.basename(mp3), sinh_s=round(dt, 2), dai_s=round(dur, 2),
                     kb=round(os.path.getsize(mp3) / 1024, 1)))
    print(rows[-1])
os.remove(os.path.join(OUT, "_tmp.wav"))
json.dump(rows, open(os.path.join(OUT, "so-lieu.json"), "w"), indent=1)
