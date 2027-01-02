# -*- coding: utf-8 -*-
"""
Localiza las caras de una imagen con YuNet, en este ordenador. Solo dice dónde están:
no reconoce a nadie. Lo usa tapar_imagenes.py.
"""
from pathlib import Path

MODELO_CARAS = Path(__file__).resolve().parent / "caras.onnx"     # lo descarga el instalador: descargar_caras.py
_DETECTOR = None


def detector_caras():
    """None si no está disponible."""
    global _DETECTOR
    if _DETECTOR is None and MODELO_CARAS.is_file():
        try:
            import cv2
            cv2.utils.logging.setLogLevel(cv2.utils.logging.LOG_LEVEL_ERROR)     # avisos internos
            # Umbral bajo: es preferible tapar algo que no es una cara a dejar una a la vista
            _DETECTOR = cv2.FaceDetectorYN.create(str(MODELO_CARAS), "", (320, 320), 0.5)
        except Exception:  # noqa: BLE001
            return None
    return _DETECTOR


def buscar_caras(im):
    """Rectángulos (x0, y0, x1, y1) de las caras, con margen para el pelo y las orejas.
    Se busca dos veces: en pequeño, para los primeros planos, y ampliando al doble,
    para las fotos de perfil de las capturas (desde unos 20 píxeles)."""
    import cv2
    detector, lado, caras = detector_caras(), max(im.shape[:2]), []
    for escala in {min(1, 640 / lado), min(2, 3840 / lado)}:
        copia = cv2.resize(im, None, fx=escala, fy=escala,
                           interpolation=cv2.INTER_AREA if escala < 1 else cv2.INTER_LINEAR)
        detector.setInputSize((copia.shape[1], copia.shape[0]))
        halladas = detector.detect(copia)[1]
        for x, y, w, h in ([] if halladas is None else halladas[:, :4] / escala):
            caras.append((float(x - w / 4), float(y - h / 4), float(x + w * 5 / 4), float(y + h * 5 / 4)))
    return caras
