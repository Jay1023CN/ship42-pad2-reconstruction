"""Erase the English text from the base art so render.cjs can set localized text on top.
Usage: python3 prep.py <readme-art-dir> <out-dir>"""
import sys, os
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
BAR = np.array([17, 29, 43, 255])

def load(n):
    return np.array(Image.open(os.path.join(src, n)).convert('RGBA')).astype(float)

def interp_band(a, y0, y1, x0, x1, pad=4):
    """Replace rows y0..y1 in columns x0..x1 with a vertical blend of the clean rows just outside."""
    top, bot = a[y0 - pad, x0:x1], a[y1 + pad, x0:x1]
    for y in range(y0, y1 + 1):
        t = (y - (y0 - pad)) / ((y1 + pad) - (y0 - pad))
        a[y, x0:x1] = top * (1 - t) + bot * t

def save(a, n):
    Image.fromarray(np.clip(a, 0, 255).astype('uint8'), 'RGBA').save(os.path.join(out, n))

# cover
a = load('tower-catch-cover.png')
interp_band(a, 66, 116, 130, 770)     # eyebrow (keeps the orange dash at x<130)
interp_band(a, 296, 392, 60, 740)     # headline line
interp_band(a, 444, 506, 60, 760)     # subtitle
save(a, 'cover.png')

# buttons
# x-extent of the English text per button, so the faint artwork beside it stays untouched
BTN_X1 = {'download': 368, 'watch': 366, 'open': 406}
for n in ('download', 'watch', 'open'):
    a = load(n + '.png')
    interp_band(a, 104, 185, 29, BTN_X1[n], pad=3)
    save(a, n + '.png')

# photo cards
for n in ('final-render', 'clay-model', 'launch-deck'):
    a = np.array(Image.open(os.path.join(src, n + '.webp')).convert('RGBA')).astype(float)
    h, w = a.shape[:2]
    y = h - 40
    while (np.abs(a[y, w - 40] - BAR).sum() < 12): y -= 1
    a[y + 2:h - 6, 24:w - 24] = BAR
    save(a, n + '.png')
