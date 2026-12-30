# Daniel APPS

An installable, responsive web app for organizing website shortcuts and locally imported files. Built with HTML, CSS and JavaScript. No build step or external dependencies are required.

## Features

- Open the hamburger menu on a phone to browse all folders.
- The app opens on the list of saved web shortcuts.
- Choose Daniel in the profile menu to remember the local profile and add, edit or delete folders and shortcuts.
- Add HTTPS website links to folders. The included shortcuts are examples.
- Import PDFs, photos and other files through the device file picker.
- Share individual files through the device share menu where supported. Otherwise the app downloads the file so you can share it manually.
- Install from a supported browser and open the app offline after its initial load.

## Profile and device limits

The profile choice is stored in the current browser. The Daniel code is `dodo123` and the guest code is `1230`. Both codes are visible in the source. This local interface feature does not provide secure identity verification or exclusive control across phones.

Browsers cannot enumerate all installed phone apps, move apps into folders or change their storage locations. These folders contain web links only. Files remain in browser storage on the current device until shared or deleted. Clearing browser data can erase them. File sharing opens the operating system share sheet when available. There is no automatic phone-to-phone transfer or cloud synchronization.

## Deploy with GitHub Pages

1. Create a GitHub repository, for example `daniel-apps`.
2. Upload the **contents** of this folder to the repository root on the `main` branch. Include the hidden `.github/workflows/pages.yml` file.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Open **Actions** and run **Deploy Daniel APPS to GitHub Pages** using **Run workflow**, or push a change to `main`.
5. Once the workflow finishes, open the deployment URL shown in the workflow or in **Settings → Pages**. It will look like `https://YOUR-USERNAME.github.io/daniel-apps/`.
6. If **Enforce HTTPS** is shown under Pages settings, enable it. Use the HTTPS URL to install the PWA.

The workflow publishes the static files directly. All asset paths are relative, so project sites under a repository name work.

### Using Git locally

From this folder, after creating an empty repository on GitHub, replace the example URL below with your repository URL.

```powershell
git init -b main
git add .
git commit -m "Add Daniel APPS PWA"
git remote add origin https://github.com/YOUR-USERNAME/daniel-apps.git
git push -u origin main
```

Then select GitHub Actions in Pages settings and run the workflow if needed. GitHub may prompt you to sign in.

## Install on a phone

Open the HTTPS Pages URL in Chrome or another supported browser and use **Install app** or **Add to Home screen**. On iPhone, open the URL in Safari and use **Share → Add to Home Screen**. Availability depends on the browser and operating system.

## Local preview

Serve this folder from localhost using a local static server. For example, if Python is installed:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000`. Service workers require HTTPS or localhost. When changing offline assets, update the cache version in `sw.js`.
