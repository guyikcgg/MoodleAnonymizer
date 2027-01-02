#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Descarga el modelo que localiza caras (YuNet, 230 KB, licencia MIT) junto al programa.
Lo ejecuta el instalador, igual que instala el OCR; después no hace falta internet.
Devuelve 0 si el modelo queda listo y 1 si no.
"""
import hashlib
import sys
import urllib.request
from pathlib import Path

DESTINO = Path(__file__).resolve().parent / "caras.onnx"
# Versión fija: si el archivo no es exactamente este, no se usa
URL = ("https://media.githubusercontent.com/media/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/"
       "models/face_detection_yunet/face_detection_yunet_2023mar.onnx")
SHA256 = "8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4"


def correcto(datos: bytes) -> bool:
    return hashlib.sha256(datos).hexdigest() == SHA256


def main() -> int:
    if DESTINO.is_file() and correcto(DESTINO.read_bytes()):
        return 0
    try:
        with urllib.request.urlopen(URL, timeout=60) as r:
            datos = r.read()
        if not correcto(datos):
            return 1
        DESTINO.write_bytes(datos)
    except OSError:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
