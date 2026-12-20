#!/usr/bin/env python3
"""Hafif portre rötuşu (yüz hatlarına dokunmaz): cilt pürüzlerini yumuşatır, yüzü hafif aydınlatır,
ton eşitler. Kullanım: python3 retouch.py girdi.png çıktı.png [güç=1.0]
Girdi: kesilmiş (şeffaf arka planlı) portre PNG. Yüz bölgesi = kesitin üst %20'si."""
import sys
import numpy as np
from PIL import Image, ImageFilter


def retouch(src, dst, strength=1.0):
    im = Image.open(src).convert("RGBA")
    a = np.array(im.getchannel("A"))
    rgb = np.array(im.convert("RGB")).astype(np.float32)
    ys = np.where(a.max(axis=1) > 128)[0]
    top, bot = ys.min(), ys.max()
    face_h = int((bot - top) * 0.20)
    region = np.zeros(a.shape, np.float32)
    region[top:top + face_h] = 1.0
    # cilt maskesi (YCrCb)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    cr = (r - (0.299 * r + 0.587 * g + 0.114 * b)) * 0.713 + 128
    cb = (b - (0.299 * r + 0.587 * g + 0.114 * b)) * 0.564 + 128
    skin = ((cr > 133) & (cr < 178) & (cb > 80) & (cb < 128)).astype(np.float32)
    mask = skin * region * (a > 128)
    mask = np.array(Image.fromarray((mask * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(3))).astype(np.float32) / 255
    # frekans ayrımı: ince detayı (gözenek/leke) azalt, kenarları koru
    low = np.array(Image.fromarray(rgb.astype("uint8")).filter(ImageFilter.GaussianBlur(2.6))).astype(np.float32)
    high = rgb - low
    T = 9.0
    keep = np.clip(np.abs(high) / T, 0, 1)
    soft = low + high * (0.30 + 0.70 * keep)
    out = rgb * (1 - mask[..., None] * 0.85 * strength) + soft * (mask[..., None] * 0.85 * strength)
    # yüzü hafif aydınlat + sıcaklık
    glow = np.array(Image.fromarray((mask * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(8))).astype(np.float32) / 255
    out[..., 0] += glow * 7 * strength
    out[..., 1] += glow * 5 * strength
    out[..., 2] += glow * 2 * strength
    out = np.clip(out, 0, 255).astype("uint8")
    res = Image.fromarray(out, "RGB").convert("RGBA")
    res.putalpha(im.getchannel("A"))
    res.save(dst)


if __name__ == "__main__":
    retouch(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1.0)
