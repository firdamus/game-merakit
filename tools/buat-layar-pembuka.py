import math, re

TEAL = "#2de2c8"


def unit(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(dx, dy) or 1
    return dx / l, dy / l


def offset_polyline(pts, d):
    n = len(pts)
    norms = []
    for i in range(n - 1):
        ux, uy = unit(pts[i], pts[i + 1])
        norms.append((-uy, ux))
    out = [(pts[0][0] + d * norms[0][0], pts[0][1] + d * norms[0][1])]
    for i in range(1, n - 1):
        n1, n2 = norms[i - 1], norms[i]
        den = 1 + n1[0] * n2[0] + n1[1] * n2[1]
        if den < 1e-6:
            out.append((pts[i][0] + d * n1[0], pts[i][1] + d * n1[1]))
        else:
            out.append((pts[i][0] + d * (n1[0] + n2[0]) / den, pts[i][1] + d * (n1[1] + n2[1]) / den))
    out.append((pts[-1][0] + d * norms[-1][0], pts[-1][1] + d * norms[-1][1]))
    return out


def rpath(pts, r=7):
    s = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for i in range(1, len(pts) - 1):
        a, v, b = pts[i - 1], pts[i], pts[i + 1]
        l1, l2 = math.dist(a, v), math.dist(v, b)
        rr = min(r, l1 / 2, l2 / 2)
        u1, u2 = unit(a, v), unit(v, b)
        p1 = (v[0] - u1[0] * rr, v[1] - u1[1] * rr)
        p2 = (v[0] + u2[0] * rr, v[1] + u2[1] * rr)
        s += f" L{p1[0]:.1f} {p1[1]:.1f} Q{v[0]:.1f} {v[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}"
    s += f" L{pts[-1][0]:.1f} {pts[-1][1]:.1f}"
    return s


class Svg:
    def __init__(self, uid, w, h):
        self.uid, self.w, self.h = uid, w, h
        self.traces, self.pulses, self.parts = [], [], []
        self.bi = 0

    def bundle(self, pts, n, gap=7, flip=False):
        i = self.bi
        self.bi += 1
        for k in range(n):
            d = (k - (n - 1) / 2) * gap
            lane = offset_polyline(pts, d)
            dpath = rpath(lane)
            delay = round(0.15 + i * 0.12 + k * 0.04, 2)
            self.traces.append(f'<path class="trace" pathLength="100" d="{dpath}" style="animation-delay:{delay}s"/>')
            dur = round(2.0 + ((k * 37 + i * 23) % 17) / 10, 2)
            neg = round(((k * 53 + i * 31) % 29) / 10, 2)
            rev = (k % 2 == 1) != flip
            cls = "pulse rev" if rev else "pulse"
            enter = round(1.9 + i * 0.1, 2)
            self.pulses.append(
                f'<path class="{cls}" pathLength="100" d="{dpath}" style="animation-duration:{dur}s,0.8s;animation-delay:-{neg}s,{enter}s"/>'
            )

    def add(self, s):
        self.parts.append(s)

    # ---------- komponen ----------
    def box(self, x, y, w, h, delay, inner):
        self.add(
            f'<g class="cmp" style="animation-delay:{delay}s,{delay + 0.7}s">'
            f'<rect class="cmp-box" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>'
            f'{inner}</g>'
        )

    def label(self, x, y, title, specs, anchor, ts, ss, gap):
        out = f'<g class="lbl" text-anchor="{anchor}"><text class="t-judul" x="{x}" y="{y}" font-size="{ts}">{title}</text>'
        for i, sp in enumerate(specs):
            out += f'<text class="t-spek" x="{x}" y="{y + gap * (i + 1) + 1}" font-size="{ss}">{sp}</text>'
        out += "</g>"
        self.add(out)

    def fan(self, cx, cy, r, speed, rev=False):
        u = self.uid
        cls = "fan-spin rev" if rev else "fan-spin"
        return (
            f'<g transform="translate({cx:.1f} {cy:.1f}) scale({r / 10:.3f})">'
            f'<circle class="ln" r="10" stroke-width="{1.2 / (r / 10):.2f}"/>'
            f'<g class="{cls}" style="animation-duration:{speed}s"><use href="#fan{u}"/></g></g>'
        )

    def cpu(self, x, y, w, h, delay):
        s = min(w, h) * 0.56
        ix, iy = x + (w - s) / 2, y + (h - s) / 2
        pins = ""
        step = 6
        k = ix + 5
        while k < ix + s - 3:
            pins += f'<path class="ln" d="M{k:.1f} {iy - 5:.1f}V{iy:.1f}M{k:.1f} {iy + s:.1f}V{iy + s + 5:.1f}"/>'
            k += step
        k = iy + 5
        while k < iy + s - 3:
            pins += f'<path class="ln" d="M{ix - 5:.1f} {k:.1f}H{ix:.1f}M{ix + s:.1f} {k:.1f}H{ix + s + 5:.1f}"/>'
            k += step
        inner = (
            pins
            + f'<rect class="ln" x="{ix:.1f}" y="{iy:.1f}" width="{s:.1f}" height="{s:.1f}" rx="5"/>'
            + f'<rect class="ln thin" x="{ix + 6:.1f}" y="{iy + 6:.1f}" width="{s - 12:.1f}" height="{s - 12:.1f}" rx="3"/>'
            + f'<text class="t-judul chip-txt" x="{x + w / 2:.1f}" y="{y + h / 2 + 5:.1f}" text-anchor="middle" font-size="{max(11, s * 0.26):.1f}">CPU</text>'
        )
        self.box(x, y, w, h, delay, inner)

    def gpu(self, x, y, w, h, delay):
        r = h * 0.25
        inner = (
            f'<path class="ln thin" d="M{x + 8:.1f} {y + h * 0.2:.1f}H{x + w - 8:.1f}M{x + 8:.1f} {y + h - 8:.1f}H{x + w - 8:.1f}"/>'
            + self.fan(x + w * 0.29, y + h * 0.54, r, 1.1)
            + self.fan(x + w * 0.71, y + h * 0.54, r, 1.1, True)
            + f'<path class="ln thin" d="M{x + w * 0.45:.1f} {y + h * 0.3:.1f}L{x + w * 0.55:.1f} {y + h * 0.78:.1f}"/>'
            + f'<circle class="led led1" cx="{x + w - 10:.1f}" cy="{y + 10:.1f}" r="2.4"/>'
        )
        self.box(x, y, w, h, delay, inner)

    def storage(self, x, y, w, h, delay):
        sx, sy, sw, sh = x + w * 0.09, y + h * 0.34, w * 0.38, h * 0.56
        hx = x + w * 0.54
        pcx, pcy, pr = hx + sw / 2, sy + sh * 0.62, sw * 0.36
        inner = (
            f'<path class="ln thin" d="M{x + w * 0.62:.1f} {y + h * 0.2:.1f}H{x + w * 0.2:.1f}M{x + w * 0.2:.1f} {y + h * 0.2:.1f}l5 -4M{x + w * 0.2:.1f} {y + h * 0.2:.1f}l5 4"/>'
            + f'<rect class="ln" x="{sx:.1f}" y="{sy:.1f}" width="{sw:.1f}" height="{sh:.1f}" rx="5"/>'
            + f'<text class="t-judul chip-txt" x="{sx + sw / 2:.1f}" y="{sy + sh * 0.55:.1f}" text-anchor="middle" font-size="{max(10, w * 0.1):.1f}">SSD</text>'
            + f'<rect class="ln" x="{hx:.1f}" y="{sy:.1f}" width="{sw:.1f}" height="{sh:.1f}" rx="5"/>'
            + f'<text class="t-judul chip-txt" x="{hx + sw / 2:.1f}" y="{sy + sh * 0.3:.1f}" text-anchor="middle" font-size="{max(9, w * 0.085):.1f}">HDD</text>'
            + f'<g transform="translate({pcx:.1f} {pcy:.1f})"><circle class="ln thin" r="{pr:.1f}"/><g class="fan-spin" style="animation-duration:2.6s"><path class="ln" d="M0 0L{pr:.1f} 0M0 0L0 {-pr * 0.6:.1f}"/><circle class="ln thin" r="{pr * 0.4:.1f}"/></g></g>'
        )
        self.box(x, y, w, h, delay, inner)

    def ram(self, x, y, w, h, delay):
        inner = ""
        for row in range(2):
            ry = y + h * (0.16 + row * 0.42)
            rh = h * 0.3
            inner += f'<rect class="ln" x="{x + w * 0.07:.1f}" y="{ry:.1f}" width="{w * 0.86:.1f}" height="{rh:.1f}" rx="3"/>'
            for c in range(4):
                cx = x + w * (0.13 + c * 0.2)
                inner += f'<rect class="ln thin" x="{cx:.1f}" y="{ry + rh * 0.2:.1f}" width="{w * 0.13:.1f}" height="{rh * 0.5:.1f}" rx="1.5"/>'
            t = x + w * 0.1
            while t < x + w * 0.9:
                inner += f'<path class="ln thin" d="M{t:.1f} {ry + rh:.1f}v3"/>'
                t += 5
        inner += f'<circle class="led led2" cx="{x + w - 9:.1f}" cy="{y + 9:.1f}" r="2.2"/>'
        self.box(x, y, w, h, delay, inner)

    def psu(self, x, y, w, h, delay):
        r = h * 0.3
        cx, cy = x + w * 0.38, y + h * 0.5
        grill = ""
        for i in range(5):
            gy = y + h * (0.24 + i * 0.13)
            grill += f'<path class="ln thin" d="M{x + w * 0.66:.1f} {gy:.1f}H{x + w * 0.9:.1f}"/>'
        inner = (
            f'<circle class="ln thin" cx="{cx:.1f}" cy="{cy:.1f}" r="{r * 1.18:.1f}"/>'
            + self.fan(cx, cy, r, 1.6)
            + f'<circle class="ln thin" cx="{cx:.1f}" cy="{cy:.1f}" r="{r * 0.55:.1f}"/>'
            + grill
            + f'<rect class="ln thin" x="{x + w * 0.72:.1f}" y="{y + h * 0.78:.1f}" width="{w * 0.18:.1f}" height="{h * 0.12:.1f}" rx="2"/>'
            + f'<circle class="led led3" cx="{x + w - 9:.1f}" cy="{y + 9:.1f}" r="2.2"/>'
        )
        self.box(x, y, w, h, delay, inner)

    def mb(self, x, y, w, h):
        u = self.uid
        ticks = ""
        t = x + 14
        while t < x + w - 10:
            ticks += f'<path class="ln pin" d="M{t:.1f} {y - 7:.1f}V{y:.1f}M{t:.1f} {y + h:.1f}V{y + h + 7:.1f}"/>'
            t += 8
        t = y + 14
        while t < y + h - 10:
            ticks += f'<path class="ln pin" d="M{x - 7:.1f} {t:.1f}H{x:.1f}M{x + w:.1f} {t:.1f}H{x + w + 7:.1f}"/>'
            t += 8
        # isi papan
        sx, sy, ss = x + w * 0.38, y + h * 0.2, w * 0.24
        ram = "".join(
            f'<rect class="ln thin" x="{x + w * (0.66 + i * 0.065):.1f}" y="{y + h * 0.14:.1f}" width="{w * 0.04:.1f}" height="{h * 0.3:.1f}" rx="1.5"/>'
            for i in range(4)
        )
        pcie = "".join(
            f'<rect class="ln thin" x="{x + w * 0.1:.1f}" y="{y + h * (0.56 + i * 0.12):.1f}" width="{w * 0.56:.1f}" height="{h * 0.045:.1f}" rx="1"/>'
            for i in range(3)
        )
        vrm = f'<rect class="ln thin" x="{x + w * 0.12:.1f}" y="{y + h * 0.16:.1f}" width="{w * 0.14:.1f}" height="{h * 0.3:.1f}" rx="2"/>'
        for i in range(4):
            vrm += f'<path class="ln thin" d="M{x + w * 0.12:.1f} {y + h * (0.22 + i * 0.07):.1f}H{x + w * 0.26:.1f}"/>'
        chipset = f'<rect class="ln thin" x="{x + w * 0.7:.1f}" y="{y + h * 0.62:.1f}" width="{w * 0.2:.1f}" height="{h * 0.2:.1f}" rx="2"/><circle class="ln thin" cx="{x + w * 0.52:.1f}" cy="{y + h * 0.5:.1f}" r="{w * 0.04:.1f}"/>'
        core = (
            f'<rect class="ln" x="{sx:.1f}" y="{sy:.1f}" width="{ss:.1f}" height="{ss:.1f}" rx="3"/>'
            f'<rect class="ln thin" x="{sx + ss * 0.2:.1f}" y="{sy + ss * 0.2:.1f}" width="{ss * 0.6:.1f}" height="{ss * 0.6:.1f}" rx="2"/>'
        )
        self.add(
            f'<g class="cmp mb" style="animation-delay:0.1s,0.8s">'
            f'<clipPath id="mbclip{u}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/></clipPath>'
            f'<rect class="halo" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>'
            f'{ticks}<rect class="cmp-box" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>'
            f'{core}{ram}{vrm}{pcie}{chipset}'
            f'<g clip-path="url(#mbclip{u})"><rect class="scan" x="{x}" y="{y - 14}" width="{w}" height="14" style="--sh:{h + 14:.0f}px"/></g>'
            f'<circle class="led led1" cx="{x + w - 10:.1f}" cy="{y + h - 10:.1f}" r="2.2"/></g>'
        )

    def render(self):
        u = self.uid
        defs = (
            f'<defs><g id="fan{u}">'
            + "".join(f'<ellipse class="blade" cx="0" cy="-5.4" rx="2.7" ry="4.6" transform="rotate({a})"/>' for a in range(0, 360, 60))
            + '<circle class="hub" r="1.8"/></g></defs>'
        )
        return (
            f'<svg class="pcb-sirkuit pcb-{u}" viewBox="0 0 {self.w} {self.h}" preserveAspectRatio="xMidYMid meet" '
            f'xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram motherboard dengan CPU, GPU, RAM, penyimpanan, dan PSU">'
            + defs
            + '<g class="traces">' + "".join(self.traces) + "</g>"
            + '<g class="pulses">' + "".join(self.pulses) + "</g>"
            + "".join(self.parts)
            + "</svg>"
        )


def landscape():
    s = Svg("l", 800, 440)
    # kabel (dibuat dulu supaya di bawah komponen)
    s.bundle([(200, 120), (200, 175), (300, 175)], 5)
    s.bundle([(250, 60), (340, 60), (340, 130)], 3)
    s.bundle([(555, 60), (460, 60), (460, 130)], 3, flip=True)
    s.bundle([(620, 120), (620, 175), (500, 175)], 5)
    s.bundle([(560, 238), (528, 238), (528, 222), (500, 222)], 5, flip=True)
    s.bundle([(560, 375), (430, 375), (430, 340)], 4)
    s.bundle([(220, 310), (220, 285), (300, 285)], 5, flip=True)
    s.bundle([(290, 370), (340, 370), (340, 340)], 3)
    s.bundle([(300, 225), (0, 225)], 3, flip=True)
    s.bundle([(385, 340), (385, 440)], 5)
    s.mb(300, 130, 200, 210)
    s.label(400, 120, "MOTHERBOARD", [], "middle", 18, 10, 14)
    s.cpu(150, 24, 100, 96, 0.3)
    s.label(140, 56, "CPU", ["Core/Thread Counts", "Clock Speed", "Socket Type"], "end", 22, 11, 15)
    s.gpu(555, 24, 130, 96, 0.4)
    s.label(702, 56, "GPU", ["VRAM, Cores", "Power Draw", "Cooling"], "start", 22, 11, 15)
    s.storage(560, 175, 130, 110, 0.5)
    s.label(702, 212, "STORAGE", ["Type NVMe/SATA", "Capacity", "Read/Write Speeds"], "start", 20, 10.5, 15)
    s.psu(560, 330, 130, 90, 0.6)
    s.label(702, 368, "PSU", ["Wattage", "Efficiency Rating", "Modular Cables"], "start", 22, 11, 15)
    s.ram(150, 310, 140, 100, 0.7)
    s.label(140, 346, "RAM", ["Capacity", "Speed DDR4/5", "Latency"], "end", 22, 11, 15)
    return s.render()


def portrait():
    s = Svg("p", 400, 540)
    s.bundle([(55, 106), (55, 215), (110, 215)], 4)
    s.bundle([(84, 106), (84, 148), (160, 148), (160, 178)], 3)
    s.bundle([(345, 106), (345, 215), (290, 215)], 4, flip=True)
    s.bundle([(316, 106), (316, 148), (240, 148), (240, 178)], 3, flip=True)
    s.bundle([(64, 392), (64, 352), (140, 352), (140, 318)], 3, flip=True)
    s.bundle([(200, 392), (200, 318)], 5)
    s.bundle([(336, 392), (336, 352), (260, 352), (260, 318)], 3)
    s.bundle([(110, 262), (0, 262)], 3, flip=True)
    s.bundle([(290, 262), (400, 262)], 3)
    s.mb(110, 178, 180, 140)
    s.label(200, 168, "MOTHERBOARD", [], "middle", 15, 10, 14)
    s.cpu(10, 30, 84, 76, 0.3)
    s.label(102, 52, "CPU", ["Core/Thread Counts", "Clock Speed", "Socket Type"], "start", 19, 9.5, 13)
    s.gpu(306, 30, 84, 76, 0.4)
    s.label(298, 52, "GPU", ["VRAM, Cores", "Power Draw", "Cooling"], "end", 19, 9.5, 13)
    s.ram(14, 392, 100, 64, 0.7)
    s.label(64, 484, "RAM", ["Capacity", "Speed DDR4/5", "Latency"], "middle", 17, 10.5, 13)
    s.storage(150, 392, 100, 64, 0.5)
    s.label(200, 484, "STORAGE", ["Type NVMe/SATA", "Capacity", "Read/Write Speeds"], "middle", 17, 10.5, 13)
    s.psu(286, 392, 100, 64, 0.6)
    s.label(336, 484, "PSU", ["Wattage", "Efficiency Rating", "Modular Cables"], "middle", 17, 10.5, 13)
    return s.render()


if __name__ == "__main__":
    import os
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "index.html")
    html = open(path, encoding="utf-8").read()
    start = html.index('<div class="pembuka-stage">')
    end = html.index("<!-- Tombol Mulai Berdenyut -->")
    new_stage = (
        '<div class="pembuka-stage">\n'
        "      <!-- Diagram sirkuit neon: versi lebar (layar landscape) dan versi tegak (HP). Digenerate dari gen_splash.py -->\n"
        f"      {landscape()}\n"
        f"      {portrait()}\n"
        "    </div>\n\n    "
    )
    html = html[:start] + new_stage + html[end:]
    # partikel latar
    if "pembuka-partikel" not in html:
        parts = "".join(
            f'<i style="--x:{(i * 37) % 100}%;--d:{6 + (i * 5) % 7}s;--s:{2 + i % 3}px;--l:-{(i * 13) % 9}s"></i>' for i in range(16)
        )
        html = html.replace(
            '<div id="layar-pembuka" role="dialog" aria-label="Layar Pembuka Interaktif">',
            '<div id="layar-pembuka" role="dialog" aria-label="Layar Pembuka Interaktif">\n    <div class="pembuka-partikel" aria-hidden="true">' + parts + "</div>",
        )
    open(path, "w", encoding="utf-8").write(html)
    print("ok", len(html))
