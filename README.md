# Lucky Wheel

A gorgeous, simple, and responsive web-based Lucky Wheel game. Built with Vite, Vanilla JS, and CSS.

🎰 **Live Demo:** [https://sangtruongtan.github.io/lucky-wheel/](https://sangtruongtan.github.io/lucky-wheel/)

## Features

- **Beautiful UI:** Glassmorphism design, vibrant gradients, and smooth animations.
- **Dynamic Options:** Add single options or **bulk add/edit** multiple options at once.
- **Physics-based Spin:** Realistic easing for a suspenseful spin.
- **Responsive:** Works seamlessly on mobile and desktop.
- **Confetti Celebration:** Fun visual feedback for the winner.

## Quick Start (Development)

1.  **Install Dependencies:**

    ```bash
    npm install
    ```

2.  **Start Dev Server:**
    ```bash
    npm run dev
    ```

## Deployment to GitHub Pages

This project is configured to deploy easily to GitHub Pages using the `gh-pages` package.

### Prerequisites

1.  Ensure you have a GitHub repository created and the remote `origin` added.

    ```bash
    git remote -v
    # If not set:
    # git remote add origin git@github.com:USERNAME/REPO_NAME.git
    ```

2.  **Crucial Step:** In `vite.config.js`, update the `base` property to match your repository name if it differs from `/lucky-wheel/`.
    ```javascript
    export default defineConfig({
      base: "/your-repo-name/",
    });
    ```
    _Current default is `/lucky-wheel/`._

### Deploying

To deploy the current state of your project to GitHub Pages, simply run:

```bash
npm run deploy
```

This command will:

1.  Build the project (`vite build`) into the `dist` folder.
2.  Push the contents of `dist` to a `gh-pages` branch on your remote repository.

Once complete, your site will be available at: [https://sangtruongtan.github.io/lucky-wheel/](https://sangtruongtan.github.io/lucky-wheel/)

### Troubleshooting

- **404 on styles/scripts:** Ensure the `base` in `vite.config.js` exactly matches your repository name with slashes (e.g., `/my-cool-wheel/`).
- **Permissions:** Ensure your GitHub Token/SSH key has permission to push to the repository.

## Customization

- **Colors:** Edit CSS variables in `style.css` (`:root`).
- **Spin Duration:** Adjust `SPIN_DURATION` in `main.js`.
