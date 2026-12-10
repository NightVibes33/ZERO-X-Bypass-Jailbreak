#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Create application icons from an image (free + paid editions).

Usage:
    python scripts/make-icon.py <source-image-path> [--free output.png] [--pro output.png]
                             [--radius pixels] [--focus 0.5,0.42]

Processing: crop to a centered square → resize → optional rounded corners → output 512 and 256 pixel sizes.
electron-builder requires icons of at least 256×256; 512 is more reliable.
"""
import argparse
import os
import sys

from PySide6.QtCore import QRectF, Qt
from PySide6.QtGui import QBrush, QColor, QImage, QPainter, QPainterPath, QPixmap
from PySide6.QtWidgets import QApplication

SIZE = 512


def load_square(src: str, focus_y: float) -> QImage:
    """Crop to a centered square. focus_y controls vertical framing (0=top, 1=bottom)."""
    img = QImage(src)
    if img.isNull():
        raise SystemExit("Cannot read image: " + src)
    w, h = img.width(), img.height()
    side = min(w, h)
    x = (w - side) // 2
    # Portrait images may favor focus_y; landscape images are vertically centered
    if h > w:
        y = int((h - side) * max(0.0, min(1.0, focus_y)))
    else:
        y = (h - side) // 2
    return img.copy(x, y, side, side)


def render(square: QImage, radius: int) -> QPixmap:
    scaled_img = square.scaled(SIZE, SIZE, Qt.KeepAspectRatio, Qt.SmoothTransformation)
    # QPainter.drawPixmap overload resolution for QImage is unreliable in PySide6; convert to QPixmap first
    scaled = QPixmap.fromImage(scaled_img)
    out = QPixmap(SIZE, SIZE)
    out.fill(Qt.transparent)
    p = QPainter(out)
    p.setRenderHint(QPainter.Antialiasing)
    p.setRenderHint(QPainter.SmoothPixmapTransform)
    if radius > 0:
        path = QPainterPath()
        path.addRoundedRect(QRectF(0, 0, SIZE, SIZE), radius, radius)
        p.setClipPath(path)
    p.drawPixmap(0, 0, scaled)
    p.end()
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("--free", default="build/icon.png")
    ap.add_argument("--pro", default="build/icon-pro.png")
    ap.add_argument("--radius", type=int, default=0, help="Corner radius (pixels at 512 size), 0=square corners")
    ap.add_argument("--focus", default="0.42", help="Portrait vertical framing 0–1, default 0.42 (slightly above center, preserving the face)")
    ap.add_argument("--only", choices=["free", "pro"], help="Output only one icon")
    args = ap.parse_args()

    app = QApplication(sys.argv)  # noqa: F841  QImage/QPixmap require QGuiApplication

    focus_y = float(args.focus)
    square = load_square(args.src, focus_y)
    pm = render(square, args.radius)

    targets = []
    if args.only != "pro":
        targets.append(args.free)
    if args.only != "free":
        targets.append(args.pro)

    for out in targets:
        os.makedirs(os.path.dirname(os.path.abspath(out)) or ".", exist_ok=True)
        pm.save(out, "PNG")
        small = out.replace(".png", "-256.png")
        pm.scaled(256, 256, Qt.KeepAspectRatio, Qt.SmoothTransformation).save(small, "PNG")
        print("wrote %s (%dx%d) and %s" % (out, SIZE, SIZE, os.path.basename(small)))


if __name__ == "__main__":
    main()
