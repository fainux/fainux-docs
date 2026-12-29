export const appName = 'fainux';
export const docsRoute = '/docs';

// Empty on fainux.org; set it to build the site for a sub-path.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// fainux's repository.
export const projectUrl = 'https://github.com/fainux/fainux';

// Where wishes are claimed and suggested: this site's issues, while fainux's own repository is private.
export const wishIssuesUrl = 'https://github.com/fainux/fainux-docs/issues/new';

// This site's repository, for the "Edit on GitHub" links.
export const gitConfig = {
  user: 'fainux',
  repo: 'fainux-docs',
  branch: 'master',
};
