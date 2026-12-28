#!/usr/bin/env python3
"""One page image, small enough to store in a Firestore document.

    python3 tools/page-for-store.py drafts/<slug>/page-03.png /tmp/page.jpg

The page a draft rests on is the evidence a reviewer looks at, so it is kept,
but a 5 MB PNG turned into base64 is a document Firestore refuses (1 MiB per
document). This writes a JPEG no wider than 1000 px and prints what it did.

Standard library only, except Pillow, which the workflow installs for exactly
this. Without Pillow it exits non-zero and says so; the caller then decides
whether to store the original or to stop.
"""
import os
import sys

MAX_WIDTH = 1000
QUALITY = 78


def main(argv):
    if len(argv) != 3:
        sys.exit("usage: page-for-store.py <in> <out>")
    src, dst = argv[1], argv[2]
    try:
        from PIL import Image
    except ImportError:
        sys.exit("Pillow is not installed, so the page cannot be shrunk")
    im = Image.open(src).convert("RGB")
    if im.width > MAX_WIDTH:
        im = im.resize((MAX_WIDTH, round(im.height * MAX_WIDTH / im.width)), Image.LANCZOS)
    im.save(dst, "JPEG", quality=QUALITY, optimize=True)
    print("page %s -> %s (%d KB)" % (os.path.basename(src), os.path.basename(dst),
                                     round(os.path.getsize(dst) / 1024)))


if __name__ == "__main__":
    main(sys.argv)
