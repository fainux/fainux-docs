export const appName = 'fainux';
export const docsRoute = '/docs';

// Set by the GitHub Pages workflow (for example `/fainux-docs`); empty when
// the site is served from the root of a domain.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// The kernel's repository.
export const projectUrl = 'https://github.com/hsluoyz/fainux';

// This site's repository, for the "Edit on GitHub" links.
export const gitConfig = {
  user: 'hsluoyz',
  repo: 'fainux-docs',
  branch: 'master',
};
