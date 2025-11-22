# README.md


A simple React application that fetches products from the Fake Store API and allows adding items to a cart via a modal.


## Features
- Fetches products from https://fakestoreapi.com/
- Responsive product grid (Tailwind)
- Add to cart with duplicate-check (alerts if item already added)
- Navbar shows cart count
- Cart modal shows current cart items and allows removing items
- Clean, component-based code


## Tech stack
- React
- Vite
- Tailwind CSS
- JavaScript (ES6+)


## Setup (local)
1. Clone or copy files.
2. Install dependencies:


```bash
npm install
```


3. Run dev server:


```bash
npm run dev
```


4. Open the displayed URL (usually http://localhost:5173)


## Deploy to Netlify
1. Push repo to GitHub.
2. Create a new site on Netlify and connect to your GitHub repo.
3. Build command: `npm run build` and Publish directory: `dist`.


## Notes
- The sample multiplies product prices by `83` to show approximate INR values — remove that if you want USD.
- The project uses a simple `alert()` for duplicate notifications — you can replace it with a nicer toast if desired.


---


If you want, I can:
- Provide a zipped project file you can download, or
- Create a ready-to-deploy GitHub repository structure (with a single commit message), or
- Convert the alert to an inline toast component.


Tell me what you'd like next.