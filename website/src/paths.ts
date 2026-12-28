export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

export const pages = [
  ['getting-started', 'Usage guide'],
  ['api-reference', 'API reference'],
  ['examples', 'Examples'],
  ['changelog', 'Changelog'],
  ['architecture', 'Architecture'],
  ['contributing', 'Contributing'],
];
