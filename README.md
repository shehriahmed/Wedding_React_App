# Wedding Invitation Studio — React/Vite deployment project

This project uses React/Vite as its application entry point and mounts the supplied standalone wedding application into the same document (without an iframe) to preserve the existing feature logic and Supabase integration.

## Deploy

1. Upload the contents of this folder to the root of a new GitHub repository.
2. Commit to the `main` branch.
3. In repository Settings → Pages, select **GitHub Actions** as the source.
4. The included workflow builds and deploys automatically on each push to `main`.

The original app is included at `public/legacy/index.html`. Keep this file in place.
