"""Muestrea N puntos por área en un GLB y los dibuja como partículas.
Sirve para decidir si una malla densa sobrevive al presupuesto de partículas.

Uso: python3 muestrear_glb.py <glb> <salida.ppm> <N> [ancho] [alto]
"""
import json, math, random, struct, sys

def cargar(ruta):
    d = open(ruta, 'rb').read(); o = 12; js = None; b = None
    while o < len(d):
        ln, typ = struct.unpack_from('<II', d, o); o += 8
        if typ == 0x4E4F534A: js = json.loads(d[o:o+ln].decode())
        elif typ == 0x004E4942: b = d[o:o+ln]
        o += ln
    return js, b

def acc(js, b, i):
    a = js['accessors'][i]; bv = js['bufferViews'][a['bufferView']]
    base = bv.get('byteOffset', 0) + a.get('byteOffset', 0); n = a['count']
    if a['type'] == 'VEC3': return [tuple(struct.unpack_from('<3f', b, base + k * 12)) for k in range(n)]
    if a['componentType'] == 5125: return list(struct.unpack_from(f'<{n}I', b, base))
    return list(struct.unpack_from(f'<{n}H', b, base))

def norm(v):
    l = math.hypot(*v) or 1; return (v[0]/l, v[1]/l, v[2]/l)

def cruz(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])

def main():
    ruta, salida, N = sys.argv[1], sys.argv[2], int(sys.argv[3])
    W = int(sys.argv[4]) if len(sys.argv) > 4 else 1000
    H = int(sys.argv[5]) if len(sys.argv) > 5 else 562
    js, b = cargar(ruta)
    pos = acc(js, b, js['meshes'][0]['primitives'][0]['attributes']['POSITION'])
    idx = acc(js, b, js['meshes'][0]['primitives'][0]['indices'])
    areas = []
    total = 0.0
    estructurado = '--estructura' in sys.argv
    for t in range(0, len(idx), 3):
        a, c, d = pos[idx[t]], pos[idx[t+1]], pos[idx[t+2]]
        u = (c[0]-a[0], c[1]-a[1], c[2]-a[2]); v = (d[0]-a[0], d[1]-a[1], d[2]-a[2])
        cr = cruz(u, v)
        ar = 0.5 * math.hypot(*cr)
        if estructurado:
            ny = abs(cr[1]) / (math.hypot(*cr) or 1)
            cy = (a[1] + c[1] + d[1]) / 3
            peso = 0.06 if cy < 0.015 else (0.15 + 0.85 * (1 - ny))
            ar *= peso
        areas.append(total); total += ar
    random.seed(7)
    xs = [p[0] for p in pos]; ys = [p[1] for p in pos]; zs = [p[2] for p in pos]
    mn = (min(xs), min(ys), min(zs)); mx = (max(xs), max(ys), max(zs))
    c = ((mn[0]+mx[0])/2, (mn[1]+mx[1])/2, (mn[2]+mx[2])/2); alto = mx[1]-mn[1]
    ojo = (c[0], mn[1]+alto*0.28, mx[2] + (mx[2]-mn[2])*0.55)
    objetivo = (c[0], mn[1]+alto*0.35, mn[2])
    f = norm((objetivo[0]-ojo[0], objetivo[1]-ojo[1], objetivo[2]-ojo[2]))
    r = norm(cruz(f, (0, 1, 0))); u = cruz(r, f)
    focal = (W/2)/math.tan(55*math.pi/360)
    pts = []
    for _ in range(N):
        x = random.random()*total
        lo, hi = 0, len(areas)-1
        while lo < hi:
            mid = (lo+hi)//2
            if areas[mid] < x: lo = mid+1
            else: hi = mid
        t = lo-1 if lo > 0 else 0
        a, bb, cc = pos[idx[t*3]], pos[idx[t*3+1]], pos[idx[t*3+2]]
        r1, r2 = random.random(), random.random()
        if r1+r2 > 1: r1, r2 = 1-r1, 1-r2
        p = (a[0] + r1*(bb[0]-a[0]) + r2*(cc[0]-a[0]),
             a[1] + r1*(bb[1]-a[1]) + r2*(cc[1]-a[1]),
             a[2] + r1*(bb[2]-a[2]) + r2*(cc[2]-a[2]))
        rel = (p[0]-ojo[0], p[1]-ojo[1], p[2]-ojo[2])
        z = rel[0]*f[0]+rel[1]*f[1]+rel[2]*f[2]
        if z <= 0.01: continue
        sx = W/2 + focal*(rel[0]*r[0]+rel[1]*r[1]+rel[2]*r[2])/z
        sy = H/2 - focal*(rel[0]*u[0]+rel[1]*u[1]+rel[2]*u[2])/z
        if 0 <= sx < W and 0 <= sy < H: pts.append((z, sx, sy))
    pts.sort(reverse=True)
    pix = [[(6, 12, 18)]*W for _ in range(H)]
    for z, sx, sy in pts:
        bri = max(0.35, min(1.0, 0.9 - z*0.25))
        col = (int(40*bri), int(170*bri), int(190*bri))
        x0, y0 = int(sx), int(sy)
        for dy in range(2):
            for dx in range(2):
                xx, yy = x0+dx, y0+dy
                if 0 <= xx < W and 0 <= yy < H: pix[yy][xx] = col
    with open(salida, 'wb') as out:
        out.write(b'P6\n%d %d\n255\n' % (W, H))
        for py in range(H):
            out.write(bytes(b for px in pix[py] for b in px))
    print(f'{salida}: {len(pts)} puntos visibles de {N}')

if __name__ == '__main__':
    main()
