export const siteUrl = (): string => {
  const env = process.env
  const url =
    env.SITE_URL ||
    (env.VERCEL_ENV === 'production' && env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : '') ||
    'http://localhost:3000'
  return url.replace(/\/$/, '')
}
