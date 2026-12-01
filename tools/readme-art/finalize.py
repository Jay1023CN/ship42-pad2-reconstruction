"""Convert rendered card PNGs to WebP. Usage: python3 finalize.py <out-dir>"""
import sys, os, glob
from PIL import Image
for d in glob.glob(os.path.join(sys.argv[1], '*')):
    if not os.path.isdir(d): continue
    for n in ('final-render', 'clay-model', 'launch-deck'):
        p = os.path.join(d, n + '.png')
        Image.open(p).save(os.path.join(d, n + '.webp'), quality=88, method=6); os.unlink(p)
    for n in glob.glob(os.path.join(d, '*.png')):
        Image.open(n).save(n, optimize=True)
