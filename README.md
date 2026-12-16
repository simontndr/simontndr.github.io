# simontndr.github.io

My simple personal website, made with React and hosted on GitHub Pages.

**Live site:** https://simontndr.github.io

## Tech stack

- [React](https://react.dev/) (bootstrapped with Create React App)
- [Tailwind CSS](https://tailwindcss.com/) with PostCSS
- npm for package management

## Project structure

```
.
├── public/             # Static assets
├── src/                # React components and app code
├── index.html
├── styles.css          # Global styles
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Getting started

Prerequisites: [Node.js](https://nodejs.org/) and npm.

```bash
# Clone the repo
git clone https://github.com/simontndr/simontndr.github.io.git
cd simontndr.github.io

# Install dependencies
npm install

# Start the dev server
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000) and reloads when you edit files.

## Available scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm start`     | Run the app in development mode              |
| `npm test`      | Run the test watcher                         |
| `npm run build` | Create an optimized production build         |

## Code formatting

This project uses [Prettier](https://prettier.io/) to keep code style consistent. To format every file in the repo, run:

```bash
npx prettier --write .
```

To format only specific files or folders, pass them instead of `.`, for example `npx prettier --write src/`.

## Git hooks with Husky

[Husky](https://typicode.github.io/husky/) manages Git hooks for this repo, so checks run automatically before commits go through. Hooks are installed when you run `npm install`, so there's no extra setup after cloning.

The hook runs Prettier on your changes before each commit, which keeps unformatted code out of the repo. If a commit is rejected, run `npx prettier --write .`, stage the changes, and commit again.

To see or change what runs, look in the `.husky/` folder at the repo root.

## Deployment

The site is served through GitHub Pages at the URL above.

## License

Personal project. All rights reserved unless a license file says otherwise.
