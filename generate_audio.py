import asyncio, json, os, re
import edge_tts

VOICE = "si-LK-ThiliniNeural"   # Alternative: "si-LK-SameeraNeural" (männlich)
OUT = "audio"

def slug(ro):
    return re.sub(r"[^a-z0-9]+", "_", ro.lower()).strip("_")

async def main():
    os.makedirs(OUT, exist_ok=True)
    with open("sinhala_text.json", encoding="utf-8") as f:
        data = json.load(f)
    names = []
    for ro, si in data.items():
        name = slug(ro) + ".mp3"
        await edge_tts.Communicate(si, VOICE).save(os.path.join(OUT, name))
        names.append(name)
        print("ok:", ro)
    with open(os.path.join(OUT, "files.json"), "w", encoding="utf-8") as f:
        json.dump(names, f)

asyncio.run(main())