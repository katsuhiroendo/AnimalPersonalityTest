"""
Free, local watercolor plates with Stable Diffusion XL (runs on Apple Silicon via MPS).

Uses the existing otter plate as an IP-Adapter style reference so new plates match the
12 AI watercolors already in the app. Writes PNG candidates; `finalize-local-art.mjs`
turns the chosen ones into public/assets/animals/<id>.jpg and updates the data.

  .art-venv/bin/python scripts/local-watercolor.py --only=raccoon,badger --seeds=1,2
  .art-venv/bin/python scripts/local-watercolor.py --pending --seeds=1      # every animal without a .jpg

Model: stabilityai/stable-diffusion-xl-base-1.0 (CreativeML Open RAIL++-M) + h94/IP-Adapter.
"""

import argparse
import json
import pathlib
import time

import torch
from diffusers import StableDiffusionXLPipeline
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
MANIFEST = json.loads((ROOT / "scripts" / "art-manifest.json").read_text())
ANIMALS = ROOT / "public" / "assets" / "animals"

STYLE = (
    "storybook botanical watercolor illustration, soft watercolor washes, delicate sepia ink outlines, "
    "muted pastel palette, loose open wreath of leaves and flowers around the animal, tiny gold sparkles, "
    "plain warm ivory paper background, centered, cute gentle expression"
)
# Species the generic subject prompt got wrong: spell out the features that make them recognisable.
OVERRIDES = {
    "serow": "Japanese serow, stocky dark grey goat-antelope with short black backward-pointing horns, pale throat mane",
    "flying-squirrel": (
        "Japanese dwarf flying squirrel mid-glide, all four legs spread wide, a furry skin membrane stretched "
        "like a square cape from wrists to ankles, huge round black eyes, flat fluffy tail, small and round"
    ),
    "albatross": "Laysan albatross seabird with very long narrow wings, white head and body, dark grey back, hooked pale pink bill",
    "manta-ray": "giant manta ray swimming, wide diamond-shaped wings, two cephalic fins curling in front of the mouth, dark back pale belly",
    "arctic-fox": "white arctic fox with pure snow-white thick fur, small round ears, bushy white tail curled around it",
    "malayan-tapir": (
        "Malayan tapir standing in side view, two-tone body: black head, black shoulders and black legs, "
        "the middle of the body and rump bright white like a white blanket draped over it, short drooping snout"
    ),
    "fruit-bat": "fruit bat flying fox hanging upside down from a branch, leathery dark brown wings wrapped around, fox-like face",
    "axolotl": "pink axolotl salamander underwater, three feathery pink external gills on each side of its head, smiling wide mouth, long tail, four small legs",
}
NEGATIVE = (
    "text, letters, words, signature, watermark, frame, border, rectangle, circle outline, ring, round frame, "
    "gold circle, medallion, photo, photorealistic, 3d render, "
    "dark background, busy background, extra legs, extra limbs, extra heads, deformed, blurry, cropped animal"
)


def parse():
    p = argparse.ArgumentParser()
    p.add_argument("--only", default="")
    p.add_argument("--pending", action="store_true")
    p.add_argument("--seeds", default="1")
    p.add_argument("--steps", type=int, default=32)
    p.add_argument("--cfg", type=float, default=6.5)
    p.add_argument("--ip-scale", type=float, default=0.45)
    p.add_argument("--ref", default="otter")
    p.add_argument("--out", required=True)
    return p.parse_args()


def main():
    a = parse()
    items = MANIFEST["items"]
    if a.only:
        wanted = [s.strip() for s in a.only.split(",")]
        items = [i for i in items if i["id"] in wanted]
    elif a.pending:
        items = [i for i in items if not (ANIMALS / f"{i['id']}.jpg").exists()]
    seeds = [int(s) for s in a.seeds.split(",")]
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)

    pipe = StableDiffusionXLPipeline.from_pretrained(
        "stabilityai/stable-diffusion-xl-base-1.0", torch_dtype=torch.float16, variant="fp16", use_safetensors=True
    )
    pipe.load_ip_adapter("h94/IP-Adapter", subfolder="sdxl_models", weight_name="ip-adapter_sdxl.safetensors")
    pipe.set_ip_adapter_scale(a.ip_scale)
    pipe.to("mps")
    ref = Image.open(ANIMALS / f"{a.ref}.jpg").convert("RGB").resize((512, 512))

    print(f"{len(items)} animals × {len(seeds)} seeds", flush=True)
    for n, item in enumerate(items, 1):
        subject = OVERRIDES.get(item["id"]) or f"{item['englishName']}, {item['subjectPrompt']}"
        prompt = f"{subject}. {STYLE}"
        for seed in seeds:
            target = out / f"{item['id']}-s{seed}.png"
            if target.exists():
                continue
            t = time.time()
            img = pipe(
                prompt=prompt,
                negative_prompt=NEGATIVE,
                ip_adapter_image=ref,
                num_inference_steps=a.steps,
                guidance_scale=a.cfg,
                width=1024,
                height=1024,
                generator=torch.Generator("cpu").manual_seed(seed),
            ).images[0]
            img.save(target)
            print(f"[{n}/{len(items)}] {item['id']} seed {seed} {time.time() - t:.0f}s", flush=True)


if __name__ == "__main__":
    main()
