function stripDataUrlPrefix(base64OrDataUrl) {
  if (!base64OrDataUrl) return base64OrDataUrl;
  const idx = base64OrDataUrl.indexOf('base64,');
  if (idx === -1) return base64OrDataUrl;
  return base64OrDataUrl.slice(idx + 'base64,'.length);
}

function toDataUrlPng(base64) {
  const clean = stripDataUrlPrefix(base64);
  return `data:image/png;base64,${clean}`;
}

module.exports = { stripDataUrlPrefix, toDataUrlPng };

