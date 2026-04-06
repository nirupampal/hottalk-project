const ABSOLUTE_URL_PATTERN = /^(?:[a-z]+:)?\/\//i;

const stripLeadingSlash = (value) => String(value).replace(/^\/+/, "");

const normalizeBasePath = (value) => {
  if (!value || value === "/") {
    return "";
  }

  return value.endsWith("/") ? value.slice(0, -1) : value;
};

export function assetPath(assetName = "") {
  const basePath = normalizeBasePath(import.meta.env.BASE_URL || "/");
  const cleanAssetName = stripLeadingSlash(assetName);

  if (!cleanAssetName) {
    return basePath || "/";
  }

  return `${basePath}/${cleanAssetName}`;
}

export function resolveAssetUrl(value, fallbackAssetName = "") {
  if (!value) {
    return fallbackAssetName ? assetPath(fallbackAssetName) : "";
  }

  if (value.startsWith("data:") || value.startsWith("blob:")) {
    return value;
  }

  if (ABSOLUTE_URL_PATTERN.test(value) || value.startsWith("/")) {
    return value;
  }

  return assetPath(value);
}
