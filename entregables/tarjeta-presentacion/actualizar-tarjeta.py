#!/usr/bin/env python3
"""Aplica al reverso de la tarjeta los ajustes de «Propuestas para mejorar tarjeta de presentacion.md».

- Reemplaza los 4 cuadros de texto del reverso por nuevos textos limpios (sin glow/contorno/sombra).
- Usa Montserrat con la jerarquía y colores propuestos.
- Alinea la columna izquierda a la izquierda y centra la derecha en un eje común.
- Se aplica a la diapositiva 1 (mockup frente+reverso) y a la diapositiva 2 (reverso solo).

Uso (requiere python-pptx):
  python3 -m venv .venv && .venv/bin/pip install python-pptx
  .venv/bin/python actualizar-tarjeta.py
"""
from __future__ import annotations

import copy

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE_TYPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

ORIGEN = "Presentación1.pptx"
DESTINO = "Presentación1-actualizada.pptx"

WHITE = RGBColor(0xFF, 0xFF, 0xFF)
CYAN = RGBColor(0x70, 0xC4, 0xDF)
ORANGE = RGBColor(0xFF, 0x9D, 0x00)

FONT_BOLD = "Montserrat"
FONT_SEMI = "Montserrat SemiBold"
FONT_MEDIUM = "Montserrat Medium"

# Eje vertical común de la columna derecha (in). Se desplazó 0,10 in a la derecha
# para que la tercera pregunta de la izquierda no roce el cierre naranja.
RIGHT_AXIS = 5.66

# Textos definitivos del reverso
SLOGAN_SUPERIOR = "¡Que moverse sea más claro!"
IDENT_PASAJERO = "PASAJERO"
PREGUNTA_PASAJERO = "¿Imaginas viajar sin preocuparte por efectivo?"
IDENT_COND = "CONDUCTOR"
PREGUNTA_COND = "¿Tienes claridad sobre tus viajes y registros?"
IDENT_ASOC = "ASOCIACIÓN"
PREGUNTA_ASOC = "¿Puedes consultar y verificar la operación de tus unidades?"
CONTACTO = "CONTACTO"
TELEFONO = "04144719804"
CORREO = "urbanpassage.mvp2025@gmail.com"
SLOGAN_INFERIOR = "¡Movilidad hecha aquí!"


def find_back_group(shapes):
    """Devuelve el grupo que contiene el cuadro de texto «¡Movilidad hecha aquí!»."""
    for sh in shapes:
        if sh.shape_type == MSO_SHAPE_TYPE.GROUP:
            for child in sh.shapes:
                if child.has_text_frame and "Movilidad hecha aquí" in child.text_frame.text:
                    return sh
            found = find_back_group(sh.shapes)
            if found is not None:
                return found
    return None


def all_groups(shapes):
    """Recorre todos los grupos (anidados incluidos) de una colección de formas."""
    for sh in shapes:
        if sh.shape_type == MSO_SHAPE_TYPE.GROUP:
            yield sh
            yield from all_groups(sh.shapes)


def get_xfrm(group):
    grp_sp_pr = group._element.find(qn("p:grpSpPr"))
    return grp_sp_pr.find(qn("a:xfrm"))


def set_xfrm(group, xfrm):
    """Sustituye el a:xfrm del grupo por una copia del original.

    python-pptx recalcula los límites del grupo al añadir/quitar hijos y eso rompe
    el transform (sobre todo en el Grupo 43, que está desplazado 4,49 in hacia abajo).
    """
    grp_sp_pr = group._element.find(qn("p:grpSpPr"))
    current = grp_sp_pr.find(qn("a:xfrm"))
    grp_sp_pr.replace(current, copy.deepcopy(xfrm))


def add_textbox(group, name, x, y, w, h, paragraphs, align):
    """Añade un cuadro de texto limpio dentro del grupo. Coordenadas en pulgadas (espacio del grupo)."""
    tb = group.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tb.name = name
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.TOP
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0

    first = True
    for spec in paragraphs:
        p = tf.paragraphs[0] if first else tf.add_paragraph()
        first = False
        p.alignment = align
        p.line_spacing = 1.0
        p.space_before = Pt(spec.get("space_before", 0))
        p.space_after = Pt(spec.get("space_after", 0))
        run = p.add_run()
        run.text = spec["text"]
        f = run.font
        f.name = spec["font"]
        f.size = Pt(spec["size"])
        f.bold = spec.get("bold", False)
        f.italic = False
        f.color.rgb = spec["color"]
    return tb


def update_back(group):
    # 1) Quitar los cuadros de texto antiguos (con Candara y efectos glow/contorno)
    old = [sh.name for sh in group.shapes if sh.shape_type == MSO_SHAPE_TYPE.TEXT_BOX]
    for sh in list(group.shapes):
        if sh.shape_type == MSO_SHAPE_TYPE.TEXT_BOX:
            sh._element.getparent().remove(sh._element)

    # 2) Slogan superior (25-28 pt, SemiBold 600, blanco)
    add_textbox(
        group, "Slogan superior", RIGHT_AXIS - 1.35, 0.78, 2.70, 0.95,
        [dict(text=SLOGAN_SUPERIOR, font=FONT_SEMI, size=26, color=WHITE)],
        PP_ALIGN.CENTER,
    )

    # 3) Columna izquierda: tres bloques (identificador cian 12 pt Bold + pregunta blanca 17-19 pt Medium)
    bloques = [
        dict(text=IDENT_PASAJERO, font=FONT_BOLD, size=12, bold=True, color=CYAN, space_after=1),
        dict(text=PREGUNTA_PASAJERO, font=FONT_MEDIUM, size=17, color=WHITE, space_after=10),
        dict(text=IDENT_COND, font=FONT_BOLD, size=12, bold=True, color=CYAN, space_after=1),
        dict(text=PREGUNTA_COND, font=FONT_MEDIUM, size=17, color=WHITE, space_after=10),
        dict(text=IDENT_ASOC, font=FONT_BOLD, size=12, bold=True, color=CYAN, space_after=1),
        dict(text=PREGUNTA_ASOC, font=FONT_MEDIUM, size=17, color=WHITE),
    ]
    add_textbox(group, "Preguntas pasajero, conductor y asociación", 0.69, 1.42, 3.20, 2.95, bloques, PP_ALIGN.LEFT)

    # 4) Contacto: etiqueta 14 pt SemiBold, teléfono 21-23 pt Bold, correo 13-14 pt Medium
    add_textbox(
        group, "Contacto", RIGHT_AXIS - 1.85, 2.64, 3.70, 0.95,
        [
            dict(text=CONTACTO, font=FONT_SEMI, size=14, color=WHITE, space_after=1),
            dict(text=TELEFONO, font=FONT_BOLD, size=22, bold=True, color=WHITE, space_after=1),
            dict(text=CORREO, font=FONT_MEDIUM, size=14, color=WHITE),
        ],
        PP_ALIGN.CENTER,
    )

    # 5) Eslogan inferior (23-25 pt, Bold 700, naranja)
    add_textbox(
        group, "Slogan inferior", RIGHT_AXIS - 1.925, 3.68, 3.85, 0.45,
        [dict(text=SLOGAN_INFERIOR, font=FONT_BOLD, size=23, bold=True, color=ORANGE)],
        PP_ALIGN.CENTER,
    )

    return old, [sh.name for sh in group.shapes]


def main():
    prs = Presentation(ORIGEN)
    for si, slide in enumerate(prs.slides, 1):
        back = find_back_group(slide.shapes)
        if back is None:
            raise SystemExit(f"No encontré la cara posterior en la diapositiva {si}")
        # Copia profunda: python-pptx recalcula el xfrm en sitio al editar los hijos.
        snapshot = [(g, copy.deepcopy(get_xfrm(g))) for g in all_groups(slide.shapes)]
        old, now = update_back(back)
        # Restaurar los límites/transforms originales de todos los grupos...
        for g, xfrm in snapshot:
            set_xfrm(g, xfrm)
        # ...y solo después mover el grupo de iconos al eje de la columna derecha.
        for sh in back.shapes:
            if sh.shape_type == MSO_SHAPE_TYPE.GROUP:
                sh.left = Inches(4.5015)
                sh.top = Inches(1.86)
        print(f"Diapositiva {si}: grupo {back.name!r}")
        print("  reemplazados:", ", ".join(old))
        print("  actuales    :", ", ".join(now))
    prs.save(DESTINO)
    print("Guardado:", DESTINO)


if __name__ == "__main__":
    main()
