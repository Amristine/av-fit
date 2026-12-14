# AV FIT images

Add your website images to this folder (`public/images/`).

## How to add images

1. Open the `public/images` folder in GitHub.
2. Choose **Add file → Upload files**.
3. Upload your images and commit the changes to `main`.

## How to use an image in the app

Files in this folder are served from the site root. For example, an image named `workout-hero.webp` can be used as:

```jsx
<img src="/images/workout-hero.webp" alt="Workout" />
```

You can also use the path with Next.js `Image`:

```jsx
import Image from "next/image";

<Image src="/images/workout-hero.webp" alt="Workout" width={1200} height={800} />
```

Use descriptive, lowercase file names. Prefer WebP or optimized PNG/JPG files.
