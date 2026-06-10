# 📷 Add Your Photos Here

Drop all of Kailey's photos into this folder (`public/images/`).
Use the exact filenames in the table below.

## Required Photos

| Filename       | Where on site            | Best subject                                      |
|----------------|--------------------------|---------------------------------------------------|
| hero.jpg       | Hero section (right)     | Back/profile of brunette or balayage. Movement.   |
| about1.jpg     | About section — left     | Kailey working at the chair or a hair close-up    |
| about2.jpg     | About section — center   | Hair oil or product beauty shot                   |
| about3.jpg     | About section — right    | Creative color from behind or a transformation    |
| photo1.jpg     | Portfolio grid — slot 1  | Dimensional brunette balayage                     |
| photo2.jpg     | Portfolio grid — slot 2  | Lived-in blonde or honey highlights               |
| photo3.jpg     | Portfolio grid — slot 3  | Back view, waves, movement                        |
| photo4.jpg     | Portfolio grid — slot 4  | Creative or fantasy color                         |
| photo5.jpg     | Portfolio grid — slot 5  | Healthy gloss or shine close-up                   |
| photo6.jpg     | Portfolio grid — slot 6  | Transformation or extension set                   |
| wellness.jpg   | Wellness section — left  | Scalp massage, hair texture, or oil close-up      |
| cta.jpg        | Final booking CTA        | Finished hair result, golden hour light           |

## After Adding a Photo

For each photo, open `public/index.html`, find the matching section, and:

1. **Delete** the `<div class="img-ph" ...>` placeholder block
2. **Find** the commented-out `<img>` tag above it (looks like `<!-- <img ...> -->`)
3. **Remove** the `<!--` and `-->` to uncomment it

Example — before:
```html
<!-- <img src="images/hero.jpg" alt="" aria-hidden="true" /> -->
<div class="img-ph" style="...">📷 Replace with images/hero.jpg</div>
```

Example — after:
```html
<img src="images/hero.jpg" alt="" aria-hidden="true" />
```

## Photo Tips

- **Golden hour light** or warm indoor light = brand consistency
- **Back views and profiles** are preferred over full face
- **Neutral backgrounds**: linen, wood, warm walls, sand, water
- **Warm color grading** across all photos = cohesive luxury feel
- **Minimum size**: 1400px wide for crisp display on large screens
- **Format**: .jpg is fine. Keep files under 500KB if possible for fast loading
