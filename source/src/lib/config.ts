import { MEGA_LINKS, MEGA_VERSION } from './releases';

export const APP_CONFIG = {
  productName: 'QECTOR Mega v5.0.0',
  packageName: 'qector-mega',
  moduleName: 'qector_mega',
  version: MEGA_VERSION,
  email: MEGA_LINKS.email,
  mailto: MEGA_LINKS.mailto,
  licensingMailto: MEGA_LINKS.licensingMailto,
  githubUrl: MEGA_LINKS.githubRepo,
  githubReleaseUrl: MEGA_LINKS.githubRelease,
  githubDiscussionUrl: MEGA_LINKS.githubDiscussion,
  pypiUrl: MEGA_LINKS.pypiRoot,
  pypiReleaseUrl: MEGA_LINKS.pypiRelease,
  blueskyUrl: MEGA_LINKS.bluesky,
  orcidUrl: MEGA_LINKS.orcid,
  linkedinUrl: MEGA_LINKS.linkedin,
  calendlyUrl: 'https://calendly.com/admin-qector/30min',
  siteUrl: 'https://qector.store',
  ogImage: 'https://qector.store/images/og-banner.png',
  legacyGithubUrl: MEGA_LINKS.legacyGithub,
  legacyPypiUrl: MEGA_LINKS.legacyPypi,
} as const;
