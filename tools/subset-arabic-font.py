"""Subset Noto Sans Arabic (SIL OFL, from the original portfolio) to Arabic + basic Latin/punctuation, width axis pinned, weight axis kept.
Usage: python subset-arabic-font.py <src.ttf> <out.woff2>  (needs fonttools + brotli; dev-time tool, not a project dependency)"""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
src, out = sys.argv[1], sys.argv[2]
f = TTFont(src)
import io
f = instancer.instantiateVariableFont(f, {"wdth": 100})
buf = io.BytesIO(); f.save(buf); buf.seek(0); f = TTFont(buf)  # round-trip so lazily loaded tables are materialised
opts = subset.Options(); opts.flavor = "woff2"; opts.layout_features = ["*"]; opts.notdef_outline = True; opts.name_IDs = ["*"]
unicodes = list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) + list(range(0x0600, 0x0700)) + list(range(0x0750, 0x0780)) + list(range(0x08A0, 0x0900)) + list(range(0xFB50, 0xFE00)) + list(range(0xFE70, 0xFF00)) + list(range(0x2000, 0x2070)) + [0x2190, 0x2192, 0x2197, 0x2196, 0x00D7, 0x2022]
sub = subset.Subsetter(opts); sub.populate(unicodes=unicodes); sub.subset(f)
f.flavor = "woff2"; f.save(out)
