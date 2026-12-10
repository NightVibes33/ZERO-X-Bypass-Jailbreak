#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Convert a PNG into a multi-size .ico (for writing EXE icons with rcedit).

Usage: python scripts/make-ico.py <source.png> <output.ico>

Each ICO size contains PNG data (supported since Vista), which is simpler and lossless compared with BMP entries.
"""
import struct
import sys

from PySide6.QtCore import Qt
from PySide6.QtGui import QImage
from PySide6.QtWidgets import QApplication

SIZES = (16, 24, 32, 48, 64, 128, 256)


def png_bytes(img: QImage) -> bytes:
    """Encode a QImage into PNG bytes."""
    from PySide6.QtCore import QBuffer, QByteArray

    ba = QByteArray()
    buf = QBuffer(ba)
    buf.open(QBuffer.WriteOnly)
    img.save(buf, "PNG")
    buf.close()
    return bytes(ba)


def main() -> None:
    if len(sys.argv) < 3:
        raise SystemExit("Usage: python scripts/make-ico.py <source.png> <output.ico>")
    src, dst = sys.argv[1], sys.argv[2]

    app = QApplication(sys.argv)  # noqa: F841  QImage requires QGuiApplication

    base = QImage(src)
    if base.isNull():
        raise SystemExit("Cannot read image: " + src)

    entries = []
    for s in SIZES:
        scaled = base.scaled(s, s, Qt.KeepAspectRatio, Qt.SmoothTransformation)
        entries.append((s, png_bytes(scaled)))

    # ICONDIR: reserved=0, type=1(icon), count
    out = bytearray(struct.pack("<HHH", 0, 1, len(entries)))
    offset = 6 + 16 * len(entries)
    for s, data in entries:
        # Write 0 for a width or height of 256
        out += struct.pack(
            "<BBBBHHII",
            s if s < 256 else 0,
            s if s < 256 else 0,
            0,        # Palette count
            0,        # Reserved
            1,        # Color planes
            32,       # Bit depth
            len(data),
            offset,
        )
        offset += len(data)
    for _s, data in entries:
        out += data

    with open(dst, "wb") as f:
        f.write(out)
    print("wrote %s (%d sizes: %s)" % (dst, len(entries), ",".join(str(s) for s in SIZES)))


if __name__ == "__main__":
    main()
