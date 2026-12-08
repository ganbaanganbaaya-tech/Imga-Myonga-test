#!/usr/bin/env python3
"""Compose the Имга Мёнга share card from the real seal. Staged under .grok/."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path("/workspace")
SEAL_PATH = ROOT / "public" / "seal.png"
OUT = ROOT / ".grok" / "og-card-2x.png"

BROWN = (0x41, 0x15, 0x09)
GOLD = (0xF4, 0xC7, 0x4B)
CREAM = (0xF7, 0xF1, 0xE6)

SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"

# Authored at 2× then downscaled so type stays sharp at 1200×630.
S = 2
W, H = 1200 * S, 630 * S


def seal_circle(diameter: int) -> Image.Image:
    im = Image.open(SEAL_PATH).convert("RGBA")
    w, h = im.size
    cx = cy = w / 2
    r = 615
    side = int(r * 2)
    left = int(round(cx - r))
    top = int(round(cy - r))
    crop = im.crop((left, top, left + side, top + side))
    mask = Image.new("L", (side, side), 0)
    ImageDraw.Draw(mask).ellipse((1, 1, side - 2, side - 2), fill=255)
    # soft edge
    mask = mask.filter(ImageFilter.GaussianBlur(radius=1.2))
    crop.putalpha(mask)
    return crop.resize((diameter, diameter), Image.Resampling.LANCZOS)


def tracked_width(text: str, font: ImageFont.FreeTypeFont, tracking: float) -> float:
    widths = [font.getlength(ch) for ch in text]
    return sum(widths) + tracking * max(0, len(text) - 1)


def draw_tracked(draw, text, font, cx, y, fill, tracking):
    total = tracked_width(text, font, tracking)
    x = cx - total / 2
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += font.getlength(ch) + tracking


def fit_size(text, path, tracking_em, max_w, start):
    size = start
    while size > 18:
        font = ImageFont.truetype(path, size)
        tracking = tracking_em * size
        if tracked_width(text, font, tracking) <= max_w:
            return font, tracking
        size -= 2
    font = ImageFont.truetype(path, size)
    return font, tracking_em * size


def main():
    canvas = Image.new("RGB", (W, H), BROWN)
    arr = np.asarray(canvas).astype(np.int16)

    yy, xx = np.mgrid[0:H, 0:W]
    cy, cx = H / 2, W * 0.34
    dist = np.sqrt(((xx - cx) / (W * 0.72)) ** 2 + ((yy - cy) / (H * 0.85)) ** 2)
    glow = np.clip(1 - dist, 0, 1) ** 1.6
    # warm lamp behind the seal
    arr = arr + (glow[..., None] * np.array([38, 22, 6])).astype(np.int16)

    vig = np.sqrt(((xx - W / 2) / (W * 0.72)) ** 2 + ((yy - H / 2) / (H * 0.78)) ** 2)
    vig = np.clip(vig, 0, 1) ** 1.35
    arr = arr * (1 - 0.28 * vig[..., None])

    rng = np.random.default_rng(11)
    noise = rng.integers(-10, 11, (H, W, 1), dtype=np.int16)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    base = Image.fromarray(arr, "RGB")

    draw = ImageDraw.Draw(base)
    # double gold rule, inset, like the seal's rings
    for inset, width in ((22 * S, 3), (36 * S, 1)):
        draw.rectangle(
            (inset, inset, W - 1 - inset, H - 1 - inset),
            outline=GOLD,
            width=width,
        )

    seal_d = 478 * S
    seal = seal_circle(seal_d)
    seal_x = 78 * S
    seal_y = (H - seal_d) // 2
    base.paste(seal, (seal_x, seal_y), seal)

    col_l = seal_x + seal_d + 28 * S
    col_r = W - 72 * S
    col_cx = (col_l + col_r) / 2
    max_w = col_r - col_l

    eyebrow = "УЛААНБААТАР"
    title = "Имга Мёнга"
    tag = "СОЛОНГОС ХААНЫ ЗООГ"

    e_font, e_track = fit_size(eyebrow, SANS, 0.28, max_w, 22 * S)
    t_font, t_track = fit_size(title, SERIF, 0.01, max_w, 92 * S)
    g_font, g_track = fit_size(tag, SANS, 0.16, max_w, 20 * S)

    e_h = e_font.getbbox(eyebrow)[3] - e_font.getbbox(eyebrow)[1]
    t_box = t_font.getbbox(title)
    t_h = t_box[3] - t_box[1]
    g_h = g_font.getbbox(tag)[3] - g_font.getbbox(tag)[1]
    gap1, gap2, rule_h = 16 * S, 18 * S, 14 * S
    block_h = e_h + gap1 + t_h + gap2 + rule_h + 14 * S + g_h
    y = (H - block_h) / 2 - 4 * S

    draw_tracked(draw, eyebrow, e_font, col_cx, y - e_font.getbbox(eyebrow)[1], GOLD, e_track)
    y += e_h + gap1
    draw_tracked(draw, title, t_font, col_cx, y - t_box[1], CREAM, t_track)
    y += t_h + gap2

    # gold rule with a small diamond, echoing the seal
    rule_w = 168 * S
    ry = y + rule_h / 2
    draw.line((col_cx - rule_w / 2, ry, col_cx - 12 * S, ry), fill=GOLD, width=max(1, S))
    draw.line((col_cx + 12 * S, ry, col_cx + rule_w / 2, ry), fill=GOLD, width=max(1, S))
    d = 5 * S
    draw.polygon(
        [(col_cx, ry - d), (col_cx + d, ry), (col_cx, ry + d), (col_cx - d, ry)],
        fill=GOLD,
    )
    y += rule_h + 14 * S
    draw_tracked(draw, tag, g_font, col_cx, y - g_font.getbbox(tag)[1], GOLD, g_track)

    base.save(OUT, "PNG")
    thumb = base.resize((600, 315), Image.Resampling.LANCZOS)
    thumb.save(ROOT / ".grok" / "og-card-thumb.png", "PNG")
    print("wrote", OUT, base.size)
    print("title font", t_font.size, "track", t_track)
    print("title width", tracked_width(title, t_font, t_track))


if __name__ == "__main__":
    main()
