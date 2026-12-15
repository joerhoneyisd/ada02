# Generate one scene's narration with ElevenLabs, from docs/Narration.md ("### Scene N — Title" headings).
# Usage (from the project folder):  python3 tools/narrate.py 37        (or: 37 --dry to see the text only)
# Needs ELEVENLABS_API_KEY in the environment (text-to-speech permission is enough).
# Voice: "Megan - Warm & Trusted Training" (1FmDfZG0Nx2dCk793S1a), model eleven_v4,
# stability 0.5, similarity 0.75 -- the settings the earlier hand-made clips used.
# Writes assets/audio/narration/EL_Megan - scene N.mp3 (overwrites). Costs ~1 credit per character.
import json, os, re, sys, urllib.request
N = int(sys.argv[1])
doc = open("docs/Narration.md").read()
m = re.search(r"^### Scene %d —.*?\n(.*?)(?=^###|^---|^## |\Z)" % N, doc, re.S | re.M)
text = re.sub(r"\n{2,}", "\n\n", m.group(1).strip())
if "--dry" in sys.argv: print(len(text), repr(text[:80])); sys.exit()
body = json.dumps({"text": text, "model_id": "eleven_v4",
  "voice_settings": {"stability": 0.5, "similarity_boost": 0.75, "style": 0.0, "use_speaker_boost": True}}).encode()
req = urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/1FmDfZG0Nx2dCk793S1a?output_format=mp3_44100_128",
  data=body, headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
try:
  data = urllib.request.urlopen(req).read()
except urllib.error.HTTPError as e:
  print("ERR", e.code, e.read()[:400]); sys.exit(1)
open("assets/audio/narration/EL_Megan - scene %d.mp3" % N, "wb").write(data)
print("scene", N, len(text), "chars ->", len(data), "bytes")
