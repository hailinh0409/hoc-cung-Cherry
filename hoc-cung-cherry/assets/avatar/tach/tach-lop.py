import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, gaussian_filter

ROOT = Path(__file__).resolve().parent
SIZE = 1024
ORIGINAL = Image.open(ROOT / "a1-goc.png").convert("RGBA")
REFERENCE = np.asarray(ORIGINAL)
SOURCE = REFERENCE.copy()
# A few almost transparent stray pixels sit well outside the illustration.
SOURCE[distance_transform_edt(SOURCE[..., 3] < 48) > 4] = 0
Y, X = np.mgrid[:SIZE, :SIZE]
OUTLINE = (58, 26, 16)


def mask(path, scale=1):
    """Rasterize an absolute M/L/C/Z path in the original image coordinates."""
    points = []
    tokens = iter(path.split())
    for command in tokens:
        if command == "Z":
            break
        if command in ("M", "L"):
            points.append((float(next(tokens)), float(next(tokens))))
        elif command == "C":
            start = np.array(points[-1])
            control1, control2, end = np.array([float(next(tokens)) for _ in range(6)]).reshape(3, 2)
            for t in np.linspace(0, 1, 49)[1:]:
                u = 1 - t
                points.append(tuple(u**3 * start + 3 * u*u*t * control1 + 3 * u*t*t * control2 + t**3 * end))
        else:
            raise ValueError(command)
    canvas = Image.new("L", (SIZE * scale, SIZE * scale))
    ImageDraw.Draw(canvas).polygon([(round(x * scale), round(y * scale)) for x, y in points], fill=255)
    if scale != 1:
        canvas = canvas.resize((SIZE, SIZE), Image.Resampling.LANCZOS)
    return np.array(canvas)


def solid(rgb, alpha):
    layer = np.empty_like(SOURCE)
    layer[..., :3] = rgb
    layer[..., 3] = alpha
    return layer


def blend(layers):
    result = Image.new("RGBA", ORIGINAL.size)
    for layer in layers:
        result.alpha_composite(Image.fromarray(layer))
    return np.array(result)


def extract(base, original_region, pixels=SOURCE):
    base[original_region] = pixels[original_region]
    return base


# The ends of the front hair meet the tops of the ears. The visible dark
# outlines along the sides of the face belong to the face layer below.
front = mask("""
    M 0 0 L 1023 0 L 1023 531 L 751 540
    C 730 539 715 532 700 530 C 689 528 681 531 673 537
    C 670 514 665 490 655 470 C 646 447 636 420 624 400
    C 614 382 604 369 596 360
    C 585 397 563 442 539 461 C 518 484 489 495 455 495
    C 487 477 513 451 526 429
    C 485 478 419 497 350 517 C 346 521 348 529 348 538
    C 334 530 318 532 305 544 L 267 548 L 0 537 Z
""") > 0

# Keep the fine fringe edge with the moving hair instead of leaving
# isolated strands on the bare skin layer.
fringe_band = (X > 348) & (X < 676) & (Y > 355) & (Y < 519)
brow_tip = (X > 635) & (X < 658) & (Y > 460) & (Y < 481)
front |= fringe_band & ~brow_tip & (distance_transform_edt(~front) <= 3)


face = mask("""
    M 329 495 C 370 447 487 433 562 372
    C 582 351 592 327 607 326 C 641 346 679 445 693 527
    C 723 523 740 548 736 581 C 734 610 707 651 669 647
    C 655 680 618 708 573 721 C 533 735 489 737 450 722
    C 410 709 372 683 353 646 C 320 654 287 624 285 585
    C 281 550 301 526 327 524 Z
""") > 0

# Preserve the exposed neck and the full original lower portion of the image.
body_area = mask("""
    M 457 712 C 486 733 539 732 566 713
    L 570 749 L 1023 753 L 1023 1023 L 0 1023 L 0 753 L 452 750 Z
""") > 0
# The face takes precedence so the original lower face outline travels with it.
face_source = face & ~front
body_source = body_area & ~face & ~front
back_source = ~(front | face_source | body_source)

neck_edge = mask("""
    M 463 770 C 452 759 449 709 456 687
    C 476 670 545 669 565 687 C 572 719 574 753 566 771 Z
""", 4)
neck_skin = mask("""
    M 471 766 C 459 751 459 709 465 692
    C 485 679 538 677 557 691 C 562 719 563 751 559 767 Z
""", 4)
neck = blend([solid(OUTLINE, neck_edge), solid((250, 197, 158), neck_skin)])
body = extract(neck, body_source)

back_shape = mask("""
    M 386 728 C 348 713 311 664 303 608
    C 292 563 297 522 304 495 C 329 435 420 423 511 439
    C 594 426 682 442 710 487 C 733 532 734 592 719 647
    C 704 699 676 727 638 736 C 610 744 558 742 513 735
    C 463 743 421 744 386 728 Z
""", 4)
back_color = np.empty_like(SOURCE[..., :3])
for channel, center, end in zip(range(3), (45, 32, 30), (63, 49, 50)):
    back_color[..., channel] = center + (end - center) * np.clip((abs(X - 512) - 90) / 120, 0, 1)
# Carry a narrow hidden overlap along the two moving hair joins.
hair_join = front & ((X < 302) | (X > 720)) & (Y > 515)
hair_join &= distance_transform_edt(~back_source) <= 10
back = extract(solid(back_color, back_shape), back_source | hair_join)
front_hair = extract(np.zeros_like(SOURCE), front)

# Padding around each feature puts the feather in nearby skin. The two
# differently shaped eye masks follow the original lashes and lower eyelids.
feature_paths = {
    "mat-mo": ["""
        M 354 514 C 376 521 391 491 425 494
        C 451 493 478 513 478 549 C 478 573 468 600 442 603
        C 414 605 393 601 383 591 C 365 578 357 544 365 533 Z
    """, """
        M 668 514 C 646 520 628 490 597 493
        C 567 494 543 518 545 550 C 543 576 556 601 583 604
        C 611 607 634 599 643 585 C 655 571 669 548 659 531 Z
    """],
    "long-may": ["""
        M 556 472 C 553 461 568 445 599 445
        C 627 445 651 460 663 478 C 663 489 641 477 629 473
        C 604 465 574 469 564 473 Z
    """],
    "mieng-cuoi": ["""
        M 468 639 C 469 629 478 626 485 633
        C 498 645 526 646 541 633 C 550 626 559 634 556 643
        C 549 658 529 663 512 663 C 491 663 473 653 468 639 Z
    """],
}
features = {
    name: (np.maximum.reduce([mask(path) for path in paths]) > 0) & face_source
    for name, paths in feature_paths.items()
}
all_features = np.logical_or.reduce(list(features.values()))

# Fit the skin color from nearby undamaged pixels. Small color variations
# around the eyelids are carried into the repair from the edges of each mask.
rgb = SOURCE[..., :3].astype(np.float32)
skin = (
    face_source & ~all_features & (X > 372) & (X < 650) & (Y > 477) & (Y < 719)
    & (rgb[..., 0] > 234) & (rgb[..., 1] > 191) & (rgb[..., 2] > 146)
    & ((Y < 594) | (Y > 655) | ((X > 450) & (X < 571)))
)
skin_patch = np.s_[326:738, 284:738]
x = (X[skin_patch] - 512) / 160
y = (Y[skin_patch] - 586) / 160
terms = np.stack([np.ones_like(x), x, y, x*x, x*y, y*y], axis=-1)
samples = skin[skin_patch]
coefficients = np.linalg.lstsq(terms[samples], rgb[skin_patch][samples], rcond=None)[0]
flat_skin = np.zeros_like(rgb)
flat_skin[skin_patch] = np.clip(terms @ coefficients, 0, 255)

# Sample only outside the feature paths for the residual color near each cut.
# Fade those samples into the fitted skin color toward the middle of the hole.
face_pixels = SOURCE.copy()
rim = face_source & ~all_features & (rgb[..., 0] > 219) & (rgb[..., 1] > 151)
distance, nearest = distance_transform_edt(~rim, return_indices=True)
residual = (rgb - flat_skin)[tuple(nearest)]
for channel in range(3):
    residual[..., channel] = gaussian_filter(residual[..., channel], 3)
repaired = flat_skin + np.clip(1 - distance[..., None] / 13, 0, 1) * residual
for region in features.values():
    strength = np.clip((distance_transform_edt(region) - 1) / 3, 0, 1)
    face_pixels[region, :3] = np.rint(
        rgb[region] * (1 - strength[region, None]) + repaired[region] * strength[region, None]
    ).clip(0, 255).astype(np.uint8)

face_hidden = mask("""
    M 333 519 C 352 468 445 437 500 409
    C 548 385 584 337 605 331 C 649 375 674 461 686 537
    C 670 564 633 579 512 598 C 419 590 353 571 333 519 Z
""", 4)
head = extract(solid(flat_skin.astype(np.uint8), face_hidden), face_source, face_pixels)

feature_layers = {}
for name, region in features.items():
    distance = distance_transform_edt(region)
    alpha = np.rint(np.clip((distance - 1) / 3, 0, 1) * 255).astype(np.uint8)
    # Match the original flattened pixels even through the soft edge.
    fraction = alpha[region, None] / 255
    patch_rgb = rgb.copy()
    patch_rgb[region] += (
        (rgb[region] - face_pixels[region, :3]) * (1 - fraction) / np.maximum(fraction, 0.001)
    )
    feature_layers[name] = solid(np.clip(np.rint(patch_rgb), 0, 255).astype(np.uint8), alpha)

closed_eyes = np.maximum(mask("""
    M 369 553 C 382 529 418 522 447 550 C 453 557 446 563 440 558
    C 418 539 393 539 378 558 C 373 564 365 559 369 553 Z
""", 4), mask("""
    M 577 550 C 606 522 642 529 655 553 C 659 560 651 564 646 558
    C 631 539 606 539 584 558 C 578 563 571 557 577 550 Z
""", 4))
open_outline = mask("""
    M 476 635 C 493 645 531 645 548 635 C 553 633 555 638 553 643
    C 545 666 526 673 512 673 C 496 673 479 663 472 644
    C 469 638 471 633 476 635 Z
""", 4)
tongue = mask("""
    M 491 660 C 504 652 522 652 534 660 C 528 665 519 668 512 668
    C 504 668 497 665 491 660 Z
""", 4)
open_mouth = blend([solid(OUTLINE, open_outline), solid((218, 119, 102), tongue)])

LAYERS = {
    "toc-sau": back,
    "than": body,
    "dau": head,
    "long-may": feature_layers["long-may"],
    "mat-mo": feature_layers["mat-mo"],
    "mat-nham": solid(OUTLINE, closed_eyes),
    "mieng-cuoi": feature_layers["mieng-cuoi"],
    "mieng-mo": open_mouth,
    "toc-truoc": front_hair,
}

def export():
    layer_dir = ROOT / "lop"
    web_dir = ROOT / "web"
    layer_dir.mkdir(exist_ok=True)
    web_dir.mkdir(exist_ok=True)
    metadata = {
        "khung": {"w": SIZE, "h": SIZE},
        "diemXoay": {
            "dau": {"x": 512, "y": 730},
            "toc-sau": {"x": 512, "y": 730},
            "than": {"x": 512, "y": 1024},
        },
        "hopChua": {},
    }
    for name, pixels in LAYERS.items():
        clean = pixels.copy()
        clean[clean[..., 3] == 0] = 0
        layer = Image.fromarray(clean)
        layer.save(layer_dir / f"{name}.png", optimize=True)
        layer.resize((300, 300), Image.Resampling.LANCZOS).save(
            web_dir / f"{name}.webp", quality=85, method=6
        )
        x0, y0, x1, y1 = layer.getbbox()
        metadata["hopChua"][name] = {"x": x0, "y": y0, "w": x1 - x0, "h": y1 - y0}
    (layer_dir / "khop.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")

    default = ("toc-sau", "than", "dau", "long-may", "mat-mo", "mieng-cuoi", "toc-truoc")
    merged = Image.new("RGBA", ORIGINAL.size)
    for name in default:
        with Image.open(layer_dir / f"{name}.png") as layer:
            merged.alpha_composite(layer)
    merged.save(ROOT / "ghep-thu.png", optimize=True)
    compare(merged)


def compare(merged):
    actual = np.asarray(merged, dtype=np.int16)
    expected = REFERENCE.astype(np.int16)
    visible = (actual[..., 3] != 0) | (expected[..., 3] != 0)
    rgba_delta = np.abs(actual - expected).max(axis=2)
    different = visible & (rgba_delta > 0)
    print(f"RGBA (one or more channels differ): {100 * different.mean():.4f}% of canvas, "
          f"{100 * different.sum() / visible.sum():.4f}% of visible pixels.")
    # Compare what the user sees on the avatar's intended background.
    background = Image.new("RGBA", ORIGINAL.size, "#cfe3ff")
    a = np.asarray(Image.alpha_composite(background, merged), dtype=np.int16)
    b = np.asarray(Image.alpha_composite(background, ORIGINAL), dtype=np.int16)
    visual_delta = np.abs(a - b).max(axis=2)
    for tolerance in (3, 8):
        different = visual_delta > tolerance
        print(f"RGB on #cfe3ff, difference > {tolerance}/255: {100 * different.mean():.4f}% of canvas, "
              f"{100 * different.sum() / visible.sum():.4f}% of visible pixels.")
    print("Saved ghep-thu.png")


if __name__ == "__main__":
    export()
