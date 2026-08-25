const optionalUrl = (value: string | undefined): string | undefined => {
  const normalized = value?.trim();
  return normalized || undefined;
};

export const environment = {
  bffBaseUrl: optionalUrl(import.meta.env.VITE_BFF_BASE_URL) ?? 'https://api.jhonlpjr-lab.dedyn.io',
  identityDemoUrl: optionalUrl(import.meta.env.VITE_IDENTITY_DEMO_URL) ?? 'https://identity.jhonlpjr-lab.dedyn.io',
  catalogDemoUrl: optionalUrl(import.meta.env.VITE_CATALOG_DEMO_URL) ?? 'https://catalog.jhonlpjr-lab.dedyn.io',
  analyticsWebUrl: optionalUrl(import.meta.env.VITE_ANALYTICS_WEB_URL),
  githubUrl: optionalUrl(import.meta.env.VITE_GITHUB_URL) ?? 'https://github.com/jhonlpjr',
  linkedinUrl: optionalUrl(import.meta.env.VITE_LINKEDIN_URL) ?? 'https://www.linkedin.com/in/jonathan-reyna-rossel-889195168',
} as const;

export const labRepositoryUrl = (repository: string): string =>
  `https://github.com/jhonlpjr-labs/${repository}`;
