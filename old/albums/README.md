# Portfolio — albums

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Editing content
- `src/data/profile.ts` — your name, bio, links, skills
- `src/data/albums.ts` — every album: story chapters, gallery, people

## Adding pictures
Put files in `public/` using the paths from `albums.ts`:

```
public/albums/product/cover.jpg   ← album cover
public/albums/product/01.jpg      ← chapter 1 photo
public/albums/product/g1.jpg      ← gallery photos
public/people/username1.jpg       ← a friend's avatar
public/people/me.jpg              ← your photo
```

Until a file exists, a placeholder that shows the expected path is displayed.
