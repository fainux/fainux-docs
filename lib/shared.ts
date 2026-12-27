export const appName = 'fainux';
export const docsRoute = '/docs';

// Empty on fainux.org; set it to build the site for a sub-path.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// The kernel's repository.
export const projectUrl = 'https://github.com/hsluoyz/fainux';

// This site's repository, for the "Edit on GitHub" links.
export const gitConfig = {
  user: 'fainux',
  repo: 'fainux-docs',
  branch: 'master',
};
