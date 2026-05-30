const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
// If deployed to Github Pages: https://<owner>.github.io/<repo-name>/
// We can get the repo name from GITHUB_REPOSITORY (e.g. "castarokio/auralis")
const repoName = isGithubActions ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}` : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: repoName,
  turbopack: {
    root: process.cwd()
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default nextConfig;
