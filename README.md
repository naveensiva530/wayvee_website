# Wayvee website

React (JavaScript) + Vite + React Router + Tailwind CSS.

## Commands

- `npm install`: install dependencies
- `npm run dev`: start the development server
- `npm run build`: create the production build in `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: check the code

## Hosting (cPanel)

1. `npm run build`
2. Upload everything inside `dist/`, also the hidden `.htaccess`, to `public_html`.

The forms are mailed to info@wayvee.in by `public/enquiry.php`.

## Structure

```
public/              Files served as they are (add favicon here)
src/
  assets/images/     Images imported by components
  components/
    layout/          Header, Footer and the shared page layout
    ui/              Small reusable components
  constants/         Shared values such as paths and menu links
  pages/             One folder per page
  routes/            Maps URLs to pages
  styles/            Tailwind setup, global styles and theme colours
  App.jsx            Root component
  main.jsx           Entry point
```

`@/` points to `src/`, for example `import Home from '@/pages/Home/Home'`.

## Adding a page

1. Create `src/pages/Name/Name.jsx`.
2. Add its path (and menu link) in `src/constants/navigation.js`.
3. Add its route in `src/routes/AppRoutes.jsx`.
4. Add its title and description in `src/constants/seo.js`. Without this the hosting answers "Page not found".

## Deployment

Configure the host to serve `index.html` for unknown URLs, so links such as
`/about` work when opened directly.
