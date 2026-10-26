"""Derive a transparent cutout from the ORIGINAL portrait (original is never modified).
Usage: python cutout.py <src.png> <out.png> <out_width>"""
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
src, out, W = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert("RGB")
a = np.asarray(im).astype(np.float32)
h, w, _ = a.shape
# background model: quadratic fit per channel to border/top samples that look like backdrop
yy, xx = np.mgrid[0:h, 0:w]
nx, ny = xx / w, yy / h
mask = np.zeros((h, w), bool)
mask[: int(h*0.12), :] = True; mask[:, : int(w*0.06)] = True; mask[:, -int(w*0.06):] = True
mask[int(h*0.55):, :] = False
mask[: int(h*0.12), int(w*0.2):int(w*0.8)] &= True
X = np.stack([np.ones_like(nx), nx, ny, nx*nx, ny*ny, nx*ny], -1)
bg = np.zeros_like(a)
for c in range(3):
    m = mask & (np.abs(a[..., c] - np.median(a[..., c][mask])) < 28)
    coef, *_ = np.linalg.lstsq(X[m], a[..., c][m], rcond=None)
    bg[..., c] = X @ coef
dist = np.sqrt(((a - bg) ** 2).sum(-1))
alpha = np.clip((dist - 14) / (38 - 14), 0, 1)
alpha = ndi.binary_closing(alpha > .5, iterations=3)
alpha = ndi.binary_fill_holes(alpha)
lab, n = ndi.label(alpha)
sizes = ndi.sum(alpha, lab, range(1, n + 1))
alpha = lab == (1 + int(np.argmax(sizes)))
soft = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))
soft = np.asarray(soft).astype(np.float32) / 255
# slight choke to kill grey halo, then decontaminate edge colour toward interior
soft = np.clip((soft - 0.32) / 0.68, 0, 1)
core = ndi.binary_erosion(alpha, iterations=6)
dil = np.asarray(Image.fromarray(np.where(core[..., None], a, 0).astype(np.uint8)))
rgba = np.dstack([a, soft * 255]).astype(np.uint8)
img = Image.fromarray(rgba, "RGBA")
img = img.resize((W, round(h * W / w)), Image.LANCZOS)
img.save(out)
print(img.size, "coverage", round(float(alpha.mean()), 3))
