# CyberShield public website

A responsive single-page research and game showcase built with React and Vite. It uses the project’s local artwork, game captures, gameplay video, and chapter PDFs.

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Run `npm run dev` and open the URL printed by Vite.
4. Run `npm run build` to create the production site in `dist/`.

## Content and assets

- Local public assets live under `public/`.
- Research PDFs have in-page preview controls only; the document list has no download or open-file action.
- Update the document list, project objectives, team, and gallery in `src/main.jsx`.
- CyberShield’s game-specific malware and tower behaviors are presented as in-game descriptions.

## Items still needed

- Confirm that the included chapter PDFs are approved for public release before deployment.
- The team profiles identify the four students as BSIT capstone researchers and Charles P. Jamer, MCGA, as capstone adviser, based on the approval sheet.
- Add original ParSU and BSIT logo files.
- Add research instruments and supplementary materials if approved for release.
- Add development images for stages not represented by the supplied assets, such as 3D modeling and initial tower sketches. The current gallery labels supplied artwork and captures without attributing unsupported stages.
- Confirm exact controls and upgrade mechanics against the playable game build.
- Add contact details only if verified and approved.

Comments are served by `api/comments.js` and stored in a private Vercel Blob store. To enable cross-device comments, create a private Blob store from the Vercel project’s **Storage** tab and connect it to the project for Production (and Preview if needed). Vercel then supplies the `BLOB_READ_WRITE_TOKEN` to the serverless function. The local Vite preview does not run Vercel API routes, so comment sharing works on the deployed Vercel site.



## Game download

The Download section links to the CyberShield v1.0.0 Windows installer hosted as a GitHub Release asset (`CyberShield_Setup.exe`, about 547 MiB). The installer is linked directly so the website deployment does not need to include a second 573 MB binary. The same section links to the game source repository.



## Deploy to GitHub Pages

This repository includes a GitHub Actions workflow that builds the Vite site and deploys `dist/` whenever changes are pushed to `main`. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow checks out Git LFS assets so the gameplay video is included in the built site.
