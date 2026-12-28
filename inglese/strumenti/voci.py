"""Genera le voci mancanti in ../voci a partire da ../dati.js.

Servono node, ffmpeg, `pip install kokoro-onnx soundfile` e i file kokoro-v1.0.onnx
e voices-v1.0.bin (https://github.com/thewh1teagle/kokoro-onnx/releases).

    python3 strumenti/voci.py CARTELLA_MODELLO

Una parola detta da sola può uscire sporca (un «uh» all'inizio, una «s» in fondo). In scelte.json
ci sono voce e velocità dei testi che col valore normale non si capivano: controllare sempre
i testi nuovi, riascoltandoli o con un riconoscitore vocale.
"""
import json, os, subprocess, sys
from multiprocessing import Pool
from pathlib import Path

APP = Path(__file__).resolve().parent.parent
VOICES = {"E": "bf_emma", "G": "bm_george"}
CHOICES = json.loads((APP / "strumenti/scelte.json").read_text())


def start(model):
    global K
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    o = ort.SessionOptions()
    o.intra_op_num_threads = 1
    s = ort.InferenceSession(f"{model}/kokoro-v1.0.onnx", o, providers=["CPUExecutionProvider"])
    K = Kokoro.from_session(s, f"{model}/voices-v1.0.bin")


def make(job):
    file, c = job
    word = " " not in c["text"]
    text = c["text"] + ("." if word else "")
    voice, speed = CHOICES.get(c["text"], [VOICES[c["voice"]], 1.1 if word else 1.0])
    audio, rate = K.create(text, voice=voice, speed=speed, lang="en-gb")
    out = APP / file
    tmp = out.with_suffix(".tmp.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-",
                    "-af", "adelay=80,apad=pad_dur=0.15,loudnorm=I=-18:TP=-2", "-ar", "24000",
                    "-c:a", "aac", "-b:a", "48k", "-movflags", "+faststart", str(tmp)],
                   input=audio.astype("float32").tobytes(), check=True)
    os.replace(tmp, out)


def clips():
    js = "import('./dati.js').then(m=>console.log(JSON.stringify([...m.allClips()])))"
    return json.loads(subprocess.check_output(["node", "-e", js], cwd=APP))


if __name__ == "__main__":
    (APP / "voci").mkdir(exist_ok=True)
    every = clips()
    todo = [j for j in every if not (APP / j[0]).exists()]
    print(len(every), "voci,", len(todo), "da generare", flush=True)
    if todo:
        with Pool(os.cpu_count(), start, (sys.argv[1],)) as p:
            for _ in p.imap_unordered(make, todo):
                pass
    extra = {f"voci/{f.name}" for f in (APP / "voci").iterdir()} - {j[0] for j in every}
    if extra:
        print("Non più usate, si possono cancellare:", *sorted(extra))
