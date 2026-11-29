"""Render mínimo de un GLB (una malla, sin materiales) para evaluar geometría.
Sin dependencias: lee el GLB, proyecta con una cámara de perspectiva y escribe
un PPM que se convierte a PNG con ImageMagick.

Uso:
  python3 render_glb.py <entrada.glb> <salida.ppm> <vista: street|opuesta|trescuartos> [ancho] [alto]
"""
import json, math, struct, sys

def cargar(ruta):
    d = open(ruta, 'rb').read()
    if d[:4] != b'glTF':
        raise SystemExit('no es un GLB')
    o = 12
    js = None
    bin_ = None
    while o < len(d):
        ln, typ = struct.unpack_from('<II', d, o)
        o += 8
        if typ == 0x4E4F534A:
            js = json.loads(d[o:o + ln].decode('utf-8'))
        elif typ == 0x004E4942:
            bin_ = d[o:o + ln]
        o += ln
    if js is None or bin_ is None:
        raise SystemExit('GLB sin JSON o BIN')
    return js, bin_

def accesor(js, bin_, indice):
    a = js['accessors'][indice]
    bv = js['bufferViews'][a['bufferView']]
    base = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    n = a['count']
    if a['type'] == 'VEC3' and a['componentType'] == 5126:
        vals = struct.unpack_from(f'<{n * 3}f', bin_, base)
        return [tuple(vals[i * 3:i * 3 + 3]) for i in range(n)]
    if a['type'] == 'SCALAR' and a['componentType'] == 5125:
        return list(struct.unpack_from(f'<{n}I', bin_, base))
    if a['type'] == 'SCALAR' and a['componentType'] == 5123:
        return list(struct.unpack_from(f'<{n}H', bin_, base))
    raise SystemExit(f'accesor no soportado: {a}')

def normalizar(v):
    l = math.hypot(*v) or 1.0
    return (v[0] / l, v[1] / l, v[2] / l)

def cruzar(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])

def main():
    ruta, salida, vista = sys.argv[1], sys.argv[2], sys.argv[3]
    W = int(sys.argv[4]) if len(sys.argv) > 4 else 1000
    H = int(sys.argv[5]) if len(sys.argv) > 5 else 562
    js, bin_ = cargar(ruta)
    pos = accesor(js, bin_, js['meshes'][0]['primitives'][0]['attributes']['POSITION'])
    idx = accesor(js, bin_, js['meshes'][0]['primitives'][0]['indices'])
    xs = [p[0] for p in pos]; ys = [p[1] for p in pos]; zs = [p[2] for p in pos]
    xs.sort(); ys.sort(); zs.sort()
    n = len(xs)
    mn = (xs[0], ys[0], zs[0]); mx = (xs[-1], ys[-1], zs[-1])
    c = ((mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2)
    alto = mx[1] - mn[1]
    if vista == 'street':
        ojo = (c[0], mn[1] + alto * 0.28, mx[2] + (mx[2] - mn[2]) * 0.55)
        objetivo = (c[0], mn[1] + alto * 0.35, mn[2])
    elif vista == 'opuesta':
        ojo = (c[0], mn[1] + alto * 0.28, mn[2] - (mx[2] - mn[2]) * 0.55)
        objetivo = (c[0], mn[1] + alto * 0.35, mx[2])
    else:
        ojo = (mx[0] + (mx[0] - mn[0]) * 0.75, mn[1] + alto * 1.05, mx[2] + (mx[2] - mn[2]) * 0.85)
        objetivo = (c[0], mn[1] + alto * 0.35, c[2])
    f = normalizar((objetivo[0] - ojo[0], objetivo[1] - ojo[1], objetivo[2] - ojo[2]))
    r = normalizar(cruzar(f, (0, 1, 0)))
    u = cruzar(r, f)
    fov = 55 * math.pi / 180
    focal = (W / 2) / math.tan(fov / 2)
    fondo = (8, 14, 20)
    buf = bytearray()
    grises = bytearray()
    zbuf = [0.0] * (W * H)
    pix = [[(8, 14, 20)] * W for _ in range(H)]
    luz = normalizar((0.35, 0.85, 0.4))
    contador = 0
    for t in range(0, len(idx), 3):
        a = pos[idx[t]]; b = pos[idx[t + 1]]; cc = pos[idx[t + 2]]
        pa = (a[0] - ojo[0], a[1] - ojo[1], a[2] - ojo[2])
        pb = (b[0] - ojo[0], b[1] - ojo[1], b[2] - ojo[2])
        pc = (cc[0] - ojo[0], cc[1] - ojo[1], cc[2] - ojo[2])
        za = pa[0] * f[0] + pa[1] * f[1] + pa[2] * f[2]
        zb = pb[0] * f[0] + pb[1] * f[1] + pb[2] * f[2]
        zc = pc[0] * f[0] + pc[1] * f[1] + pc[2] * f[2]
        if za <= 0.01 or zb <= 0.01 or zc <= 0.01:
            continue
        xa = pa[0] * r[0] + pa[1] * r[1] + pa[2] * r[2]
        ya = pa[0] * u[0] + pa[1] * u[1] + pa[2] * u[2]
        xb = pb[0] * r[0] + pb[1] * r[1] + pb[2] * r[2]
        yb = pb[0] * u[0] + pb[1] * u[1] + pb[2] * u[2]
        xc = pc[0] * r[0] + pc[1] * r[1] + pc[2] * r[2]
        yc = pc[0] * u[0] + pc[1] * u[1] + pc[2] * u[2]
        ax = W / 2 + focal * xa / za; ay = H / 2 - focal * ya / za
        bx = W / 2 + focal * xb / zb; by = H / 2 - focal * yb / zb
        cx = W / 2 + focal * xc / zc; cy = H / 2 - focal * yc / zc
        area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)
        if area >= 0:
            continue
        nrm = normalizar(cruzar((b[0] - a[0], b[1] - a[1], b[2] - a[2]), (cc[0] - a[0], cc[1] - a[1], cc[2] - a[2])))
        inten = 0.18 + 0.82 * max(0.0, nrm[0] * luz[0] + nrm[1] * luz[1] + nrm[2] * luz[2])
        col = (int(70 * inten), int(120 * inten), int(140 * inten))
        minx = max(0, int(min(ax, bx, cx))); maxx = min(W - 1, int(max(ax, bx, cx)) + 1)
        miny = max(0, int(min(ay, by, cy))); maxy = min(H - 1, int(max(ay, by, cy)) + 1)
        if minx > maxx or miny > maxy:
            continue
        ia = 1.0 / za; ib = 1.0 / zb; ic = 1.0 / zc
        for py in range(miny, maxy + 1):
            fy = py + 0.5
            for px in range(minx, maxx + 1):
                fx = px + 0.5
                w0 = ((bx - ax) * (fy - ay) - (by - ay) * (fx - ax)) / area
                w1 = ((cx - bx) * (fy - by) - (cy - by) * (fx - bx)) / area
                w2 = 1.0 - w0 - w1
                if w0 < 0 or w1 < 0 or w2 < 0:
                    continue
                z = w2 * ia + w0 * ib + w1 * ic
                k = py * W + px
                if z > zbuf[k]:
                    zbuf[k] = z
                    pix[py][px] = col
        contador += 1
    filas = []
    for py in range(H):
        fila = bytearray()
        for px in range(W):
            fila += bytes(pix[py][px])
        filas.append(bytes(fila))
    with open(salida, 'wb') as out:
        out.write(b'P6\n%d %d\n255\n' % (W, H))
        out.write(b''.join(filas))
    print(f'{salida}: {W}x{H}, {contador} triangulos dibujados de {len(idx)//3}')

if __name__ == '__main__':
    main()
