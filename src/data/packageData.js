export const packageData = {
  name: 'gpushx',
  version: '0.1.11',
  description:
    'A friendly CLI to create GitHub repositories, push branches, verify changes, and manage repo visibility.',
  installCommand: 'npm install -g gpushx',
  repoLink: 'https://www.npmjs.com/package/gpushx',
  npmModified: 'May 2, 2026',
  bins: ['gpush', 'gpushx'],
  features: [
    {
      title: 'CLI UI Concept',
      kicker: 'Terminal-first control',
      body:
        'List commands, authenticate, initialize repositories, push branches, and verify state without leaving your terminal.',
    },
    {
      title: 'GitHub Integration',
      kicker: 'Device Flow login',
      body:
        'Sign in once with browser approval, create repositories, open pull requests, merge branches, switch visibility, and publish gists.',
    },
    {
      title: 'Vercel + Render Support',
      kicker: 'Deploy from the folder you are in',
      body:
        'Connect frontend projects to Vercel and backend services to Render, then trigger preview or production deployments from the CLI.',
    },
    {
      title: 'Developer-Friendly Workflow',
      kicker: 'Less tab-hopping',
      body:
        'Wraps the repetitive repo creation, commit, push, visibility, and deployment chores into fast prompts and memorable commands.',
    },
  ],
  usage: [
    'gpush -list',
    'gpush setup',
    'gpush init my-repo public',
    'gpush create feature-login',
    'gpush verify',
    'gpush merge feature-login',
    'gpush switch private',
    'gpush gist notes.md',
    'gpush setup vercel',
    'gpush deploy render',
  ],
};

export const developer = {
  name: 'Vinay Reddy',
  role: 'Creator of gpushx',
  bio:
    'Developer focused on fast, practical tooling that keeps everyday shipping workflows inside the terminal.',
  links: {
    linkedin: 'https://www.linkedin.com/in/vinay-reddy-a1aa7024b/',
    x: 'https://x.com/VinnuGollakoti',
    github: 'https://github.com/vinnugollakoti/',
  },
};
