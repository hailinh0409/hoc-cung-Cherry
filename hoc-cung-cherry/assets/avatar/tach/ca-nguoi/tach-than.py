from pathlib import Path
import json

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from ghep_trang_phuc import ghep, mode, nen_trong, nv

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT.parents[1]
SIZE = (1024, 1800)
Y, X = np.mgrid[:SIZE[1], :SIZE[0]]
OUTLINE = (58, 26, 16)
HEAD = ('toc-sau', 'dau', 'long-may', 'mat-mo', 'mieng-cuoi', 'toc-truoc')
ORDER = ('toc-sau', 'chan', 'minh', 'ta-truoc', 'tay-trai', 'tay-phai',
         'cang-tay-phai', *HEAD[1:])

# Trái/phải là của nhân vật. Tay phải ở bên trái ảnh.
UNIFORM = {
    'joints': {'vai-phai': (390, 837), 'vai-trai': (630, 837),
               'khuyu-phai': (353, 1070), 'hong': (512, 1080)},
    'arm-right': 'M 250 791 L 395 791 C 394 820 380 840 382 863 C 399 896 405 934 403 961 C 399 1001 369 1123 354 1188 C 362 1220 348 1276 333 1306 L 265 1310 Z',
    'arm-left': 'M 761 791 L 625 791 C 627 820 641 841 638 861 C 620 902 619 937 616 961 C 621 1010 649 1124 669 1188 C 658 1220 673 1270 688 1306 L 761 1310 Z',
    'shirt': 'M 393 798 C 360 811 353 849 362 871 C 382 910 387 949 395 977 C 409 1012 395 1037 405 1059 L 612 1059 C 621 1037 609 1012 624 975 C 632 940 642 904 657 870 C 668 843 659 819 629 798 Z',
    'skirt': 'M 414 1049 L 609 1049 C 623 1069 611 1091 634 1122 C 659 1163 672 1222 681 1264 L 704 1340 L 311 1340 L 337 1268 C 347 1213 367 1152 391 1115 C 409 1090 404 1067 414 1049 Z',
    'legs': (
        'M 396 1369 C 415 1351 463 1348 494 1360 L 488 1428 L 401 1428 Z',
        'M 527 1360 C 552 1348 599 1351 624 1369 L 618 1428 L 533 1428 Z',
    ),
    'legs-start': 1353, 'leg-fill': (249, 199, 165),
    'air': ((392, 1070), (626, 1070)),
    'fore-right': [(980, 409), (1000, 403), (1020, 399), (1050, 394),
                   (1080, 386), (1110, 377), (1140, 367), (1170, 357), (1188, 356)],
    'fore-left': [(980, 617), (1000, 616), (1020, 620), (1050, 625),
                  (1080, 632), (1110, 641), (1140, 651), (1170, 660), (1188, 661)],
    'hand-right': [(1188, 356), (1201, 359), (1217, 358), (1235, 353), (1261, 350),
                   (1270, 342), (1280, 339), (1290, 338), (1295, 333), (1297, 319)],
    'hand-left': [(1188, 661), (1201, 660), (1217, 661), (1235, 664), (1260, 668),
                  (1275, 678), (1285, 679), (1290, 681), (1295, 685), (1297, 705)],
}

AO_DAI = {
    'joints': {'vai-phai': (377, 832), 'vai-trai': (643, 832),
               'khuyu-phai': (367, 999), 'hong': (512, 1115), 'ta-truoc': (512, 1090)},
    'arm-right': 'M 300 788 L 415 788 C 412 805 405 828 407 858 C 411 882 417 901 410 935 C 402 982 411 1013 396 1088 C 390 1129 382 1169 380 1200 C 397 1221 390 1279 379 1316 L 300 1320 Z',
    'arm-left': 'M 727 788 L 608 788 C 610 807 617 829 616 858 C 611 882 602 901 609 935 C 619 982 608 1016 624 1088 C 632 1128 640 1168 644 1200 C 627 1223 633 1279 645 1316 L 727 1320 Z',
    'shirt': 'M 398 791 C 369 804 363 845 377 876 C 399 915 408 948 414 980 C 424 1010 408 1037 391 1087 L 402 1104 L 620 1104 L 632 1087 C 617 1045 600 1010 607 978 C 613 945 625 908 644 875 C 656 847 652 814 626 791 Z',
    'skirt': 'M 415 1083 L 607 1083 C 619 1127 630 1188 640 1244 C 650 1281 649 1317 655 1353 L 677 1514 L 343 1514 L 364 1332 C 368 1300 372 1271 379 1240 C 390 1169 398 1128 415 1083 Z',
    'legs': (
        'M 377 1477 C 399 1457 472 1458 504 1481 L 501 1591 L 376 1582 Z',
        'M 519 1480 C 555 1457 627 1457 647 1477 L 648 1582 L 518 1591 Z',
    ),
    'legs-start': 1520, 'leg-fill': (240, 239, 247),
    'air': ((413, 1000), (611, 1000)),
    'fore-right': [(953, 413), (975, 413), (1005, 410), (1035, 406),
                   (1060, 403), (1090, 399), (1130, 391), (1170, 385), (1196, 384)],
    'fore-left': [(953, 611), (975, 609), (1005, 612), (1035, 616),
                  (1060, 619), (1090, 622), (1130, 630), (1170, 635), (1196, 638)],
    'hand-right': [(1196, 384), (1209, 384), (1220, 392), (1240, 395), (1275, 395),
                   (1285, 394), (1290, 380), (1302, 383), (1310, 382), (1317, 378), (1321, 360)],
    'hand-left': [(1196, 638), (1209, 637), (1220, 630), (1240, 625), (1275, 627),
                  (1285, 627), (1290, 643), (1302, 640), (1310, 641), (1317, 643), (1321, 660)],
    'panel': 'M 401 1140 C 472 1142 550 1142 622 1140 C 628 1232 639 1439 643 1529 C 646 1553 637 1568 511 1571 C 385 1568 372 1554 376 1529 C 382 1427 389 1237 401 1140 Z',
}


def mask(path, scale=1):
    """Rasterize a path in the original coordinates."""
    points = []
    tokens = iter(path.split())
    for command in tokens:
        if command == "Z":
            break
        if command in ("M", "L"):
            points.append((float(next(tokens)), float(next(tokens))))
        elif command == "C":
            start = np.array(points[-1])
            c1, c2, end = np.array([float(next(tokens)) for _ in range(6)]).reshape(3, 2)
            for t in np.linspace(0, 1, 36)[1:]:
                u = 1 - t
                points.append(tuple(u**3 * start + 3*u*u*t*c1 + 3*u*t*t*c2 + t**3*end))
        else:
            raise ValueError(command)
    canvas = Image.new("L", tuple(n * scale for n in SIZE))
    ImageDraw.Draw(canvas).polygon([(round(x * scale), round(y * scale)) for x, y in points], fill=255)
    if scale != 1:
        canvas = canvas.resize(SIZE, Image.Resampling.LANCZOS)
    return np.asarray(canvas)


def blank():
    return np.zeros((*SIZE[::-1], 4), dtype=np.uint8)


def disk(x, y, rx, ry):
    # A pixel-wide antialias ramp at the outer edge.
    radius = np.hypot((X - x) / rx, (Y - y) / ry)
    return np.rint(np.clip((1 - radius) * min(rx, ry) + .5, 0, 1) * 255).astype(np.uint8)


def paint(layer, alpha, color):
    tile = np.empty_like(layer)
    tile[..., :3] = color
    tile[..., 3] = alpha
    return np.array(Image.alpha_composite(Image.fromarray(layer), Image.fromarray(tile)))


def padded_shape(path, color, width=6):
    alpha = mask(path, 2)
    inner = np.minimum(alpha, np.clip(ndimage.distance_transform_edt(alpha > 127) - width, 0, 1) * 255)
    layer = paint(blank(), alpha, OUTLINE)
    return paint(layer, inner.astype(np.uint8), color)


def with_pixels(layer, original, region):
    layer[region] = original[region]
    return layer


def shoulder(part, scanned, x, y, cloth, rx):
    # Rounded sleeve turns around a cap that extends into the torso.
    result = paint(blank(), disk(x, y, rx, 30), cloth)
    # Hidden backing may only extend to the inside of the original silhouette.
    result[scanned[..., 3] == 0] = 0
    return with_pixels(result, scanned, part)


def source_ao_dai():
    im = Image.open(ASSETS / 'tp/aodai.webp').convert('RGB')
    bo = np.asarray(im).astype(int)
    a1, a9 = nv(1), nv(9)
    da9 = a9['da']
    b = bo[712:]
    distance = np.linalg.norm(b - da9, axis=-1)
    rg, gb = b[..., 0] - b[..., 1], b[..., 1] - b[..., 2]
    labels, count = ndimage.label(distance < 18)
    sizes = np.bincount(labels.ravel(), minlength=count + 1)
    core = (labels > 0) & (sizes[labels] > 300)
    rim = ndimage.binary_dilation(core, iterations=8) & ~core
    shades = b[rim & (distance > 18) & (distance < 75) & (rg > 40) & (rg < 100)
               & (gb > 15) & (gb < 50)]
    shadow = mode(shades) if len(shades) > 200 else da9 * [.86, .74, .72]
    return np.asarray(ghep(1, bo, nen_trong(im, 712), da9, shadow, a1))


def source_uniform():
    img = Image.open(ASSETS / 'than/a1.webp').convert('RGB')
    return np.dstack((np.asarray(img), nen_trong(img, 0)))


def join_elbow(right, scanned, region, pivot, cloth, radius, slope):
    x, y = pivot
    # Split across the centerline of the sleeve/skin, at a right angle.
    below = (Y - y) + slope * (X - x) >= 0
    upper = right.copy()
    round_join = disk(x, y, radius, radius - 8)
    upper[below] = 0
    upper = with_pixels(upper, scanned, region & below & (round_join > 127))
    forearm = paint(blank(), disk(x, y + 2, radius - 5, radius - 9), cloth)
    forearm[scanned[..., 3] == 0] = 0
    forearm = with_pixels(forearm, scanned, region & below)
    # Above the split only extend the lower piece inside the upper arm.
    forearm[~below & ~region] = 0
    # Put the original colors back at the join in the neutral pose.
    forearm = with_pixels(forearm, scanned, region & ~below & (round_join > 127))
    return upper, forearm


def clear_arm_windows(source, seeds):
    # Flood fill misses the enclosed background between each arm and the waist.
    rgb = source[..., :3]
    labels, _ = ndimage.label((rgb.min(axis=-1) >= 243) & (np.ptp(rgb, axis=-1) < 7))
    ids = [labels[y, x] for x, y in seeds]
    holes = np.isin(labels, [i for i in ids if i])
    rim = ndimage.binary_dilation(holes, iterations=2) & (rgb.min(axis=-1) > 220)
    clean = source.copy()
    clean[rim, 3] = 0
    return clean


def draw_rear_hem(body, cloth):
    # The rear hem joins the waist under the sleeves and the hands. Rebuild
    # that stretch of its contour, then meet the scanned hem below the hands.
    samples = (([1040, 1060, 1100, 1150, 1200, 1250, 1300, 1322],
                [407, 399, 390, 382, 376, 370, 365, 363]),
               ([1045, 1065, 1100, 1150, 1200, 1250, 1300, 1322],
                [616, 624, 632, 642, 646, 651, 654, 659]))
    for index, (ys, xs) in enumerate(samples):
        edge = np.interp(np.arange(SIZE[1]), ys, xs)[:, None]
        distance = (edge - X) if index else (X - edge)
        blend = np.minimum(np.clip((Y - ys[0]) / 14, 0, 1),
                           np.clip((ys[-1] - Y) / 14, 0, 1))
        outer = np.clip(distance + .5, 0, 1)
        inner = np.clip(distance - 6.5, 0, 1)
        contour = np.dstack((np.array(OUTLINE) + inner[..., None]
                             * (np.array(cloth) - OUTLINE), outer * 255))
        side = (distance < 8) & (blend > 0) & ((X < 440) if not index else (X > 584))
        body[side] = np.rint(body[side] * (1 - blend[side, None])
                            + contour[side] * blend[side, None]).astype(np.uint8)


def make_parts(source, style, ao):
    visible = source[..., 3] != 0
    if ao:
        from_neck = Y >= 736
        # The source's neck starts below the transferred head; retain the old outline.
        from_neck &= (Y >= 768) | ((X >= 436) & (X <= 586))
    else:
        neck = mask('M 460 715 L 564 715 C 567 736 567 758 582 772 L 442 772 C 455 751 458 737 460 715 Z') > 0
        from_neck = (Y >= 751) | neck
    available = visible & from_neck
    right_region = mask(style['arm-right']) > 0
    left_region = mask(style['arm-left']) > 0
    # At the overlapping hand, trace the finger outline separately from the hem.
    for region, side in ((right_region, 'right'), (left_region, 'left')):
        points = style['fore-' + side][:-1] + style['hand-' + side]
        ys, xs = np.array(points).T
        rows = (Y >= ys[0]) & (Y <= ys[-1])
        edge = np.interp(np.arange(SIZE[1]), ys, xs)[:, None]
        region[Y >= ys[0]] = False
        region |= rows & ((X > edge) if side == 'left' else (X < edge))
        region &= available
    leg_region = available & (Y >= style['legs-start'])
    if ao:
        panel_shape = mask(style['panel']) > 0
        leg_region &= ~panel_shape
    else:
        # The visible hem is scalloped. Leave its blue pixels with the skirt.
        r, g, b = [source[..., c].astype(int) for c in range(3)]
        leg_region &= (Y > 1381) | ((r > b + 4) & (g >= b - 4))
    body_region = available & ~right_region & ~left_region & ~leg_region
    joints = style['joints']
    cloth = (246, 245, 251) if ao else (239, 236, 248)
    legs = blank()
    for path in style['legs']:
        support = padded_shape(path, style['leg-fill'])
        legs = np.array(Image.alpha_composite(Image.fromarray(legs), Image.fromarray(support)))
    legs = with_pixels(legs, source, leg_region)

    shirt = padded_shape(style['shirt'], cloth)
    skirt = padded_shape(style['skirt'], cloth if ao else (42, 48, 72))
    under = np.array(Image.alpha_composite(Image.fromarray(skirt), Image.fromarray(shirt)))
    under[~available] = 0
    # The top collar passes in front of a hidden neck extension when the head tilts.
    neck = padded_shape(
        ('M 462 695 C 482 679 543 679 563 695 C 567 718 568 755 578 774 L 445 774 C 457 751 458 718 462 695 Z'
         if ao else
         'M 467 694 C 486 678 537 678 556 694 C 565 713 561 751 576 775 L 446 775 C 460 747 458 710 467 694 Z'),
        tuple(source[746, 512, :3]), width=7)
    under = np.array(Image.alpha_composite(Image.fromarray(under), Image.fromarray(neck)))
    body = with_pixels(under, source, body_region)
    right = shoulder(right_region, source, *joints['vai-phai'], cloth, 31)
    left = shoulder(left_region, source, *joints['vai-trai'], cloth, 31)
    upper, forearm = join_elbow(right, source, right_region, joints['khuyu-phai'],
                               cloth if ao else tuple(source[1068, 349, :3]),
                               37, -.065 if ao else -.24)
    layers = {'chan': legs, 'minh': body, 'tay-trai': left, 'tay-phai': upper,
              'cang-tay-phai': forearm}
    if ao:
        panel_region = body_region & panel_shape
        panel = with_pixels(blank(), source, panel_region)
        # (At rest the top of the flap meets an uninterrupted piece of white fabric.)
        exposed = panel_region & (Y > 1190)
        body[exposed] = under[exposed]
        draw_rear_hem(body, cloth)
        layers['ta-truoc'] = panel
    return layers


def load_head():
    result = {}
    for key in (*HEAD, 'mat-nham', 'mieng-mo'):
        part = Image.open(ROOT.parent / 'lop' / f'{key}.png').convert('RGBA')
        layer = Image.new('RGBA', SIZE)
        layer.paste(part, (0, 0))
        result[key] = layer
    return result


def compare(merged, original, name):
    bg = Image.new('RGBA', SIZE, '#cfe3ff')
    compare_with = Image.fromarray(original)
    a = np.asarray(Image.alpha_composite(bg, merged), dtype=np.int16)[..., :3]
    b = np.asarray(Image.alpha_composite(bg, compare_with), dtype=np.int16)[..., :3]
    delta = np.abs(a - b).max(axis=-1)
    visible = (np.asarray(merged)[..., 3] != 0) | (original[..., 3] != 0)
    change = delta > 8
    print(f'{name}: RGB > 8/255: {100 * change.mean():.4f}% frame, '
          f'{100 * change.sum() / visible.sum():.4f}% of visible pixels')


def export():
    heads = load_head()
    meta = {'khung': {'w': SIZE[0], 'h': SIZE[1]}, 'bo': {}}
    for name, reference, style in (('dong-phuc', source_uniform, UNIFORM),
                                   ('ao-dai', source_ao_dai, AO_DAI)):
        source = clear_arm_windows(reference(), style['air'])
        png = ROOT / 'lop' / name
        web = ROOT / 'web' / name
        png.mkdir(parents=True, exist_ok=True)
        web.mkdir(parents=True, exist_ok=True)
        layers = {}
        for key, pixels in make_parts(source, style, name == 'ao-dai').items():
            pixels[pixels[..., 3] == 0] = 0
            layer = Image.fromarray(pixels)
            layer.save(png / f'{key}.png', optimize=True)
            layer.resize((640, 1125), Image.Resampling.LANCZOS).save(web / f'{key}.webp', quality=85, method=6)
            layers[key] = layer
        layers.update(heads)
        order = [key for key in ORDER if key in layers]
        merged = Image.new('RGBA', SIZE)
        for key in order:
            merged.alpha_composite(layers[key])
        merged.save(ROOT / f'ghep-{name}.png', optimize=True)
        compare(merged, source, name)
        joints = {'dau': (512, 730), **style['joints']}
        meta['bo'][name] = {'diemXoay': {key: {'x': x, 'y': y} for key, (x, y) in joints.items()},
                            'thuTuLop': order}
        print(f'{name}: {sum(file.stat().st_size for file in web.glob("*.webp")) / 1024:.1f} KiB WebP')
    (ROOT / 'lop/khop.json').write_text(json.dumps(meta, indent=2) + chr(10), encoding='utf-8')


if __name__ == '__main__':
    export()

