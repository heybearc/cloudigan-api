function standbyUrl() {
  const url = process.env.STANDBY_URL || process.env.BASE_URL;
  if (!url) {
    throw new Error('STANDBY_URL or BASE_URL is required for Cloudigan API contract tests');
  }
  return url.replace(/\/$/, '');
}

async function request(path, options = {}) {
  const response = await fetch(`${standbyUrl()}${path}`, options);
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { response, text, json };
}

module.exports = { standbyUrl, request };
