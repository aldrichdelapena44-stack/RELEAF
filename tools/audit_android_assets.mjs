/**
 * RELEAF
 * Milestone 2 - Android Asset Audit
 *
 * Read-only utility.
 * Requires Node.js 18+.
 * No external dependencies.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

export const PROJECT_ROOT = fs.realpathSync(
  fileURLToPath(new URL("../", import.meta.url))
);

const IMAGE_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".svg",
  ".gif",
  ".bmp",
  ".avif",
  ".ico"
]);

const LARGE_IMAGE_BYTES = 300000;

export const PROTECTED_IMAGES = Object.freeze([
  "img/banners/ic_greeting_bird.png",
  "img/banners/releaf_logo_wordmark.png",
  "img/banners/splash_bottom_art.png"
]);

export function sha256(value) {
  return crypto
    .createHash("sha256")
    .update(value)
    .digest("hex");
}

export function readText(filename) {
  return new TextDecoder("utf-8", {
    fatal: true
  })
    .decode(fs.readFileSync(filename))
    .replace(/^\uFEFF/, "");
}

export function walk(directory) {
  return fs.readdirSync(directory, {
    withFileTypes: true
  })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap(entry => {
      const filename = path.join(directory, entry.name);

      if (entry.isSymbolicLink()) {
        throw new Error(
          `Symbolic link requires manual review: ${filename}`
        );
      }

      if (entry.isDirectory()) {
        return walk(filename);
      }

      return entry.isFile() ? [filename] : [];
    });
}

function relativeTo(root, filename) {
  return path.relative(root, filename)
    .split(path.sep)
    .join("/");
}

export function locateAndroidMain(input) {
  if (!input || !input.trim()) {
    throw new Error(
      "Supply the Android source path or set RELEAF_ANDROID_SRC."
    );
  }

  const base = path.resolve(input);

  const candidates = [
    base,
    path.join(base, "main"),
    path.join(base, "src", "main"),
    path.join(base, "app", "src", "main")
  ];

  for (const root of candidates) {
    if (
      fs.existsSync(path.join(root, "AndroidManifest.xml")) &&
      fs.existsSync(path.join(root, "java")) &&
      fs.existsSync(path.join(root, "res")) &&
      fs.statSync(path.join(root, "java")).isDirectory() &&
      fs.statSync(path.join(root, "res")).isDirectory()
    ) {
      return fs.realpathSync(root);
    }
  }

  throw new Error(
    `Android source directory not found: ${base}`
  );
}

export function readSnapshot() {
  const filename = path.join(
    PROJECT_ROOT,
    "data",
    "counts-snapshot.json"
  );

  const snapshot = JSON.parse(readText(filename));

  if (
    snapshot.schemaVersion !== 1 ||
    !Array.isArray(snapshot.assetAudit?.references) ||
    !Array.isArray(snapshot.assetAudit?.imageFiles) ||
    !snapshot.datasets ||
    Object.keys(snapshot.datasets).length === 0
  ) {
    throw new Error(
      "Invalid Milestone 1 counts-snapshot.json."
    );
  }

  return snapshot;
}

export function imageDestination(relative) {
  const allowed =
    /^img\/(?:banners|branding|icons|plants|pests|soil|seasons|waste|recycling)\/[A-Za-z0-9_-]+\.(?:png|jpg|jpeg|webp|svg|gif|bmp|avif|ico)$/i;

  if (typeof relative !== "string" || !allowed.test(relative)) {
    throw new Error(
      `Unapproved image destination: ${relative}`
    );
  }

  let current = PROJECT_ROOT;
  const segments = relative.split("/");

  for (let i = 0; i < segments.length; i++) {
    current = path.join(current, segments[i]);

    try {
      const stat = fs.lstatSync(current);

      if (stat.isSymbolicLink()) {
        throw new Error(
          `Symbolic-link destination rejected: ${current}`
        );
      }

      if (
        i < segments.length - 1 &&
        !stat.isDirectory()
      ) {
        throw new Error(
          `Destination parent is not a directory: ${current}`
        );
      }

      if (
        i === segments.length - 1 &&
        !stat.isFile()
      ) {
        throw new Error(
          `Destination is not a regular file: ${current}`
        );
      }
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }
  }

  return current;
}

function blankText(value) {
  return value.replace(/[^\r\n]/g, " ");
}

function maskJava(source) {
  return source.replace(
    /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g,
    blankText
  );
}

function maskXmlComments(source) {
  return source.replace(
    /<!--[\s\S]*?-->/g,
    blankText
  );
}

function cleanXml(source) {
  return source
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\?[\s\S]*?\?>/g, "")
    .trim();
}

function lineAt(source, offset) {
  return source.slice(0, offset).split("\n").length;
}

function xmlRoot(source) {
  return cleanXml(source)
    .match(/^<([A-Za-z_][\w:.-]*)\b/)?.[1] ?? null;
}

function resourceIdentity(relative) {
  const match = relative.match(
    /^res\/(drawable|mipmap)(?:-[^/]+)?\/([^/]+)$/
  );

  if (!match) {
    return null;
  }

  const extension = path.extname(match[2]).toLowerCase();

  if (
    extension !== ".xml" &&
    !IMAGE_EXTENSIONS.has(extension)
  ) {
    return null;
  }

  return {
    type: match[1],
    name: match[2]
      .slice(0, -extension.length)
      .replace(/\.9$/, ""),
    extension
  };
}

function dimensionsOfPng(buffer, filename) {
  if (
    buffer.length < 33 ||
    buffer.subarray(0, 8).toString("hex") !==
    "89504e470d0a1a0a" ||
    buffer.toString("ascii", 12, 16) !== "IHDR"
  ) {
    throw new Error(`Invalid PNG header: ${filename}`);
  }

  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);

  if (width === 0 || height === 0) {
    throw new Error(
      `Invalid PNG dimensions: ${filename}`
    );
  }

  return { width, height };
}

export function inspectFile(filename, relative) {
  const buffer = fs.readFileSync(filename);

  const extension = path.extname(filename)
    .toLowerCase();

  const dimensions = extension === ".png"
    ? dimensionsOfPng(buffer, filename)
    : { width: null, height: null };

  return {
    source: relative,
    extension,
    bytes: buffer.length,
    sha256: sha256(buffer),
    width: dimensions.width,
    height: dimensions.height,
    over300KB: buffer.length > LARGE_IMAGE_BYTES
  };
}

function decodeXml(value) {
  const entities = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&apos;": "'"
  };

  return value.replace(
    /&(?:#x[0-9a-fA-F]+|#\d+|[A-Za-z]+);|&/g,
    entity => {
      if (Object.hasOwn(entities, entity)) {
        return entities[entity];
      }

      if (/^&#x/i.test(entity)) {
        return String.fromCodePoint(
          parseInt(entity.slice(3, -1), 16)
        );
      }

      if (/^&#\d+;$/.test(entity)) {
        return String.fromCodePoint(
          parseInt(entity.slice(2, -1), 10)
        );
      }

      throw new Error(`Unsupported XML entity: ${entity}`);
    }
  );
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseAttributes(source) {
  const result = {};

  const lexer =
    /\s+([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/y;

  let cursor = 0;

  while (source.slice(cursor).trim()) {
    lexer.lastIndex = cursor;

    const match = lexer.exec(source);

    if (!match) {
      throw new Error(
        `Invalid XML attributes near: ${source.slice(cursor, cursor + 80)}`
      );
    }

    if (Object.hasOwn(result, match[1])) {
      throw new Error(
        `Duplicate XML attribute: ${match[1]}`
      );
    }

    result[match[1]] = decodeXml(
      match[2] ?? match[3]
    );

    cursor = lexer.lastIndex;
  }

  return result;
}

function loadDefaultColors(xmlFiles) {
  const colors = new Map();

  for (const file of xmlFiles) {
    if (
      !/^res\/values\/[^/]+\.xml$/.test(file.relative)
    ) {
      continue;
    }

    const source = cleanXml(file.text);

    for (const match of source.matchAll(
      /<(color|item)\b([^<>]*?)>([^<>]*)<\/\1\s*>/g
    )) {
      const attrs = parseAttributes(match[2]);

      const isColor =
        match[1] === "color" ||
        attrs.type === "color";

      if (!isColor || !attrs.name) {
        continue;
      }

      if (colors.has(attrs.name)) {
        throw new Error(
          `Duplicate default color: ${attrs.name}`
        );
      }

      colors.set(
        attrs.name,
        decodeXml(match[3]).trim()
      );
    }
  }

  return colors;
}

function colorToSvg(value, colors, seen = new Set()) {
  if (value === undefined) {
    return "none";
  }

  const reference = value.match(
    /^@color\/([A-Za-z0-9_]+)$/
  );

  if (reference) {
    const name = reference[1];

    if (!colors.has(name) || seen.has(name)) {
      throw new Error(
        `Missing or cyclic color reference: ${value}`
      );
    }

    return colorToSvg(
      colors.get(name),
      colors,
      new Set([...seen, name])
    );
  }

  if (value === "@android:color/transparent") {
    return "none";
  }

  if (value === "@android:color/white") {
    return "#FFFFFF";
  }

  if (value === "@android:color/black") {
    return "#000000";
  }

  if (/^#[0-9a-fA-F]{8}$/.test(value)) {
    // Android: AARRGGBB
    // CSS/SVG: RRGGBBAA
    return `#${value.slice(3)}${value.slice(1, 3)}`;
  }

  if (/^#[0-9a-fA-F]{4}$/.test(value)) {
    // Android: ARGB
    // CSS/SVG: RGBA
    return `#${value.slice(2)}${value[1]}`;
  }

  if (/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)) {
    return value;
  }

  throw new Error(
    `Unsupported Android color: ${value}`
  );
}

function numeric(value, label, min = 0, max = Infinity) {
  if (
    typeof value !== "string" ||
    !/^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)
  ) {
    throw new Error(`Invalid ${label}: ${value}`);
  }

  const number = Number(value);

  if (
    !Number.isFinite(number) ||
    number < min ||
    number > max
  ) {
    throw new Error(
      `Out-of-range ${label}: ${value}`
    );
  }

  return number;
}

function dp(value, label) {
  if (
    typeof value !== "string" ||
    !/^\d+(?:\.\d+)?dp$/.test(value)
  ) {
    throw new Error(
      `Unsupported ${label}: ${value}`
    );
  }

  return numeric(
    value.slice(0, -2),
    label,
    Number.EPSILON
  );
}

function allowAttributes(attrs, allowed, location) {
  for (const key of Object.keys(attrs)) {
    if (key.startsWith("xmlns:")) {
      continue;
    }

    if (!allowed.includes(key)) {
      throw new Error(
        `${location}: unsupported attribute ${key}`
      );
    }
  }
}

export function vectorFeatures(source) {
  const xml = cleanXml(source);

  return {
    colorReferences: [...new Set(
      xml.match(/@color\/[A-Za-z0-9_]+/g) ?? []
    )],

    themeReferences: [...new Set(
      xml.match(/\?(?:android:)?(?:attr\/)?[A-Za-z0-9_]+/g) ?? []
    )],

    gradients:
      /<gradient\b|<aapt:attr\b/.test(xml),

    trimPaths:
      /android:trimPath(?:Start|End|Offset)\s*=/.test(xml),

    groups:
      /<group\b/.test(xml),

    clipPaths:
      /<clip-path\b/.test(xml)
  };
}

export function convertVector(source, colors) {
  const xml = cleanXml(source);

  const features = vectorFeatures(xml);

  if (
    features.themeReferences.length ||
    features.gradients ||
    features.trimPaths ||
    features.groups ||
    features.clipPaths
  ) {
    throw new Error(
      `Vector requires manual conversion: ${JSON.stringify(features)}`
    );
  }

  const root = xml.match(
    /^<vector\b([^>]*)>([\s\S]*)<\/vector\s*>$/
  );

  if (!root) {
    throw new Error(
      "Expected an Android vector root element."
    );
  }

  const attrs = parseAttributes(root[1]);

  allowAttributes(attrs, [
    "android:name",
    "android:width",
    "android:height",
    "android:viewportWidth",
    "android:viewportHeight",
    "android:alpha",
    "android:autoMirrored"
  ], "vector");

  if (
    attrs["android:autoMirrored"] !== undefined &&
    attrs["android:autoMirrored"] !== "false"
  ) {
    throw new Error(
      "Automatic RTL mirroring requires manual review."
    );
  }

  const width = dp(
    attrs["android:width"],
    "vector width"
  );

  const height = dp(
    attrs["android:height"],
    "vector height"
  );

  const viewportWidth = numeric(
    attrs["android:viewportWidth"],
    "viewport width",
    Number.EPSILON
  );

  const viewportHeight = numeric(
    attrs["android:viewportHeight"],
    "viewport height",
    Number.EPSILON
  );

  const alpha = numeric(
    attrs["android:alpha"] ?? "1",
    "vector alpha",
    0,
    1
  );

  const paths = [];

  const content = root[2];

  const lexer =
    /\s*<path\b([^>]*?)(?:\/>|>\s*<\/path\s*>)/y;

  let cursor = 0;

  while (content.slice(cursor).trim()) {
    lexer.lastIndex = cursor;

    const match = lexer.exec(content);

    if (!match) {
      throw new Error(
        "Unsupported vector child element."
      );
    }

    const a = parseAttributes(match[1]);

    allowAttributes(a, [
      "android:name",
      "android:pathData",
      "android:fillColor",
      "android:fillAlpha",
      "android:fillType",
      "android:strokeColor",
      "android:strokeWidth",
      "android:strokeAlpha",
      "android:strokeLineCap",
      "android:strokeLineJoin",
      "android:strokeMiterLimit"
    ], "path");

    const d = a["android:pathData"];

    if (!d || !d.trim()) {
      throw new Error(
        "Vector pathData is empty."
      );
    }

    const fillType = a["android:fillType"] ?? "nonZero";

    if (!["nonZero", "evenOdd"].includes(fillType)) {
      throw new Error(
        `Unsupported fill type: ${fillType}`
      );
    }

    const cap = a["android:strokeLineCap"] ?? "butt";
    const join = a["android:strokeLineJoin"] ?? "miter";

    if (!["butt", "round", "square"].includes(cap)) {
      throw new Error(
        `Unsupported stroke line cap: ${cap}`
      );
    }

    if (!["miter", "round", "bevel"].includes(join)) {
      throw new Error(
        `Unsupported stroke line join: ${join}`
      );
    }

    const svgAttrs = {
      d,

      fill: colorToSvg(
        a["android:fillColor"],
        colors
      ),

      "fill-opacity": numeric(
        a["android:fillAlpha"] ?? "1",
        "fill alpha",
        0,
        1
      ),

      "fill-rule":
        fillType === "evenOdd" ? "evenodd" : "nonzero",

      stroke: colorToSvg(
        a["android:strokeColor"],
        colors
      ),

      "stroke-width": numeric(
        a["android:strokeWidth"] ?? "0",
        "stroke width"
      ),

      "stroke-opacity": numeric(
        a["android:strokeAlpha"] ?? "1",
        "stroke alpha",
        0,
        1
      ),

      "stroke-linecap": cap,
      "stroke-linejoin": join,

      "stroke-miterlimit": numeric(
        a["android:strokeMiterLimit"] ?? "4",
        "stroke miter limit",
        1
      )
    };

    const serialized = Object.entries(svgAttrs)
      .map(([key, value]) =>
        `${key}="${escapeXml(value)}"`
      )
      .join(" ");

    paths.push(`  <path ${serialized} />`);

    cursor = lexer.lastIndex;
  }

  if (paths.length === 0) {
    throw new Error("Vector contains no paths.");
  }

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg"`,
    `     width="${width}" height="${height}"`,
    `     viewBox="0 0 ${viewportWidth} ${viewportHeight}"`,
    `     preserveAspectRatio="none" opacity="${alpha}">`,
    ...paths,
    "</svg>",
    ""
  ].join("\n");

  return {
    svg,
    width,
    height,
    features
  };
}

function classify(variants) {
  if (variants.length === 0) {
    return {
      kind: "unresolved",
      disposition: "unresolved"
    };
  }

  if (variants.every(v => v.extension === ".png")) {
    return {
      kind: "PNG",
      disposition: "copy-original-image"
    };
  }

  if (
    variants.every(v =>
      IMAGE_EXTENSIONS.has(v.extension)
    ) &&
    new Set(variants.map(v => v.extension)).size === 1
  ) {
    return {
      kind: "other-image",
      disposition: "copy-original-image"
    };
  }

  if (
    variants.every(v => v.xmlKind === "vector")
  ) {
    return {
      kind: "XML-vector",
      disposition: "convert-vector-to-svg"
    };
  }

  if (
    variants.every(v =>
      ["shape", "selector"].includes(v.xmlKind)
    )
  ) {
    return {
      kind: "XML-shape-selector",
      disposition: "adapt-to-existing-css-tokens"
    };
  }

  if (
    variants.every(v => v.extension === ".xml")
  ) {
    return {
      kind: "XML-composite",
      disposition: "composite-or-variant-review"
    };
  }

  return {
    kind: "ambiguous",
    disposition: "manual-review"
  };
}

function samePaths(a, b) {
  return JSON.stringify([...a].sort()) ===
    JSON.stringify([...b].sort());
}

function recommendVariant(variants) {
  return [...variants].sort((a, b) => {
    const areaA = (a.width ?? 0) * (a.height ?? 0);
    const areaB = (b.width ?? 0) * (b.height ?? 0);

    if (areaA !== areaB) {
      return areaB - areaA;
    }

    const nodpiA = a.source.includes("/drawable-nodpi/");
    const nodpiB = b.source.includes("/drawable-nodpi/");

    if (nodpiA !== nodpiB) {
      return Number(nodpiB) - Number(nodpiA);
    }

    if (a.bytes !== b.bytes) {
      return a.bytes - b.bytes;
    }

    return a.source.localeCompare(b.source);
  })[0];
}

export function auditAndroidAssets(input) {
  const root = locateAndroidMain(input);
  const snapshot = readSnapshot();

  const errors = [];
  const warnings = [];

  const resourcePaths = walk(
    path.join(root, "res")
  );

  const javaPaths = walk(
    path.join(root, "java")
  ).filter(filename =>
    filename.endsWith(".java")
  );

  const xmlPaths = [
    path.join(root, "AndroidManifest.xml"),

    ...resourcePaths.filter(filename =>
      filename.endsWith(".xml")
    )
  ];

  const xmlFiles = xmlPaths.map(filename => ({
    filename,
    relative: relativeTo(root, filename),
    text: readText(filename)
  }));

  const xmlByPath = new Map(
    xmlFiles.map(file => [file.relative, file])
  );

  const colors = loadDefaultColors(xmlFiles);

  const images = [];
  const resourceIndex = new Map();

  const logoCandidates = [];
  const logoXmlMarkers = [];
  const drawableAliases = new Map();

  for (const filename of resourcePaths) {
    const relative = relativeTo(root, filename);

    const extension = path.extname(filename)
      .toLowerCase();

    const basename = path.basename(
      filename,
      extension
    );

    if (basename === "releaf_logo") {
      logoCandidates.push(relative);
    }

    let metadata = null;

    if (IMAGE_EXTENSIONS.has(extension)) {
      metadata = inspectFile(filename, relative);
      images.push(metadata);
    }

    const identity = resourceIdentity(relative);

    if (!identity) {
      continue;
    }

    const key = `${identity.type}:${identity.name}`;

    const xmlKind = extension === ".xml"
      ? xmlRoot(xmlByPath.get(relative)?.text ?? "")
      : null;

    if (extension === ".xml" && !xmlKind) {
      errors.push(
        `Cannot identify XML root: ${relative}`
      );
    }

    const variant = {
      ...(metadata ?? inspectFile(filename, relative)),
      xmlKind
    };

    if (!resourceIndex.has(key)) {
      resourceIndex.set(key, []);
    }

    resourceIndex.get(key).push(variant);
  }

  for (const file of xmlFiles) {
    const source = maskXmlComments(file.text);

    for (const match of source.matchAll(
      /\b(?:android:)?name\s*=\s*["']releaf_logo["']/g
    )) {
      logoXmlMarkers.push({
        source: file.relative,
        line: lineAt(source, match.index)
      });
    }

    if (
      /^res\/values(?:-[^/]+)?\//.test(file.relative)
    ) {
      for (const match of source.matchAll(
        /<(item|drawable|mipmap)\b([^>]*?)\/?>/g
      )) {
        const attrs = parseAttributes(match[2]);

        const type = match[1] === "item"
          ? attrs.type
          : match[1];

        if (
          ["drawable", "mipmap"].includes(type) &&
          attrs.name
        ) {
          const key = `${type}:${attrs.name}`;

          if (!drawableAliases.has(key)) {
            drawableAliases.set(key, []);
          }

          drawableAliases.get(key).push({
            source: file.relative,
            line: lineAt(source, match.index)
          });
        }
      }
    }
  }

  const references = new Map();

  function addReference(type, name, source, line) {
    const key = `${type}:${name}`;

    if (!references.has(key)) {
      references.set(key, []);
    }

    references.get(key).push({ source, line });
  }

  for (const filename of javaPaths) {
    const relative = relativeTo(root, filename);

    const source = maskJava(readText(filename));

    for (const match of source.matchAll(
      /\bR\s*\.\s*(drawable|mipmap)\s*\.\s*([A-Za-z_][A-Za-z0-9_]*)/g
    )) {
      const before = source.slice(
        Math.max(0, match.index - 40),
        match.index
      );

      // Android framework resources are not app-owned assets.
      if (/\bandroid\s*\.\s*$/.test(before)) {
        continue;
      }

      addReference(
        match[1],
        match[2],
        relative,
        lineAt(source, match.index)
      );
    }
  }

  for (const file of xmlFiles) {
    const source = maskXmlComments(file.text);

    for (const match of source.matchAll(
      /@(drawable|mipmap)\/([A-Za-z0-9_]+)/g
    )) {
      addReference(
        match[1],
        match[2],
        file.relative,
        lineAt(source, match.index)
      );
    }
  }

  const approved = new Map(
    snapshot.assetAudit.references.map(resource => [
      `${resource.androidResourceType}:${resource.drawable}`,
      resource
    ])
  );

  for (const key of approved.keys()) {
    if (!references.has(key)) {
      errors.push(
        `Previously recorded reference is absent: ${key}`
      );
    }
  }

  const resources = [];

  for (const [key, usedBy] of [...references.entries()]
    .sort(([a], [b]) => a.localeCompare(b))) {

    const [androidResourceType, drawable] =
      key.split(":");

    const variants = resourceIndex.get(key) ?? [];
    const classification = classify(variants);

    const previous = approved.get(key);

    let image = previous?.image ?? null;

    const isKnownLogo =
      key === "drawable:releaf_logo";

    if (!previous) {
      errors.push(
        `New reference outside the approved snapshot: ${key}`
      );
    }

    if (
      previous &&
      !isKnownLogo &&
      !samePaths(
        previous.androidResourceFiles,
        variants.map(v => v.source)
      )
    ) {
      errors.push(
        `Resource variant inventory changed: ${key}`
      );
    }

    if (
      previous &&
      !isKnownLogo &&
      previous.disposition !== classification.disposition
    ) {
      errors.push(
        `Resource type changed: ${key}`
      );
    }

    if (drawableAliases.has(key)) {
      errors.push(
        `Drawable alias requires manual resolution: ${key}`
      );
    }

    if (classification.kind === "unresolved") {
      if (isKnownLogo) {
        warnings.push(
          "Known missing drawable: releaf_logo. No substitution."
        );
      } else {
        errors.push(
          `Missing referenced resource: ${key}`
        );
      }
    }

    if (
      isKnownLogo &&
      classification.kind !== "unresolved"
    ) {
      if (
        classification.disposition ===
        "copy-original-image"
      ) {
        image =
          `img/branding/releaf_logo${variants[0].extension}`;
      } else if (
        classification.kind === "XML-vector"
      ) {
        image = "img/branding/releaf_logo.svg";
      } else {
        errors.push(
          "Exact releaf_logo resource found but requires manual conversion."
        );
      }
    }

    if (classification.kind === "ambiguous") {
      errors.push(
        `Mixed or unsupported resource variants: ${key}`
      );
    }

    if (
      [
        "copy-original-image",
        "convert-vector-to-svg"
      ].includes(classification.disposition)
    ) {
      if (!image) {
        errors.push(
          `No approved web image path: ${key}`
        );
      } else {
        imageDestination(image);
      }
    }

    if (
      drawable === "chatgpt_image_reference" &&
      image !== "img/recycling/recycling_symbol.png"
    ) {
      errors.push(
        "Approved recycling image rename does not match."
      );
    }

    const vectorReports = [];

    if (classification.kind === "XML-vector") {
      for (const variant of variants) {
        const source = xmlByPath.get(
          variant.source
        )?.text;

        if (!source) {
          errors.push(
            `Missing vector XML: ${variant.source}`
          );

          continue;
        }

        const features = vectorFeatures(source);

        try {
          const converted = convertVector(
            source,
            colors
          );

          vectorReports.push({
            source: variant.source,
            ...converted,
            status: "convertible"
          });
        } catch (error) {
          vectorReports.push({
            source: variant.source,
            features,
            status: "unsupported",
            error: error.message
          });

          errors.push(
            `${variant.source}: ${error.message}`
          );
        }
      }
    }

    resources.push({
      key,
      drawable,
      androidResourceType,
      androidResourceFiles:
        variants.map(v => v.source),
      image,
      disposition: classification.disposition,
      kind: classification.kind,
      variants,
      vectorReports,
      usedBy
    });
  }

  const duplicateGroups = resources
    .filter(resource =>
      resource.variants.length > 1 &&
      [
        "PNG",
        "other-image",
        "XML-vector"
      ].includes(resource.kind)
    )
    .map(resource => {
      const hashes = new Set(
        resource.variants.map(v => v.sha256)
      );

      const dimensions = new Set(
        resource.variants.map(v =>
          `${v.width}x${v.height}`
        )
      );

      return {
        key: resource.key,
        drawable: resource.drawable,
        image: resource.image,
        variants: resource.variants,

        identical:
          hashes.size === 1 &&
          dimensions.size === 1,

        recommended:
        recommendVariant(resource.variants).source
      };
    });

  const referencedPngPaths = new Set(
    resources.flatMap(resource =>
      resource.variants
        .filter(v => v.extension === ".png")
        .map(v => v.source)
    )
  );

  const allPngs = images.filter(
    image => image.extension === ".png"
  );

  const unreferencedPngs = allPngs.filter(
    image => !referencedPngPaths.has(image.source)
  );

  const protectedImages = PROTECTED_IMAGES.map(relative => {
    const destination = imageDestination(relative);

    const basename = path.basename(relative);

    const candidates = images.filter(image =>
      path.basename(image.source) === basename
    );

    if (!fs.existsSync(destination)) {
      errors.push(
        `Protected website image is absent: ${relative}`
      );

      return {
        destination: relative,
        existing: null,
        candidates
      };
    }

    const existing = inspectFile(
      destination,
      relative
    );

    const comparisons = candidates.map(candidate => ({
      ...candidate,

      matchesWebsite:
        candidate.sha256 === existing.sha256
    }));

    for (const candidate of comparisons) {
      if (!candidate.matchesWebsite) {
        warnings.push(
          `Protected image differs: ${relative} versus ${candidate.source}. Existing website image retained.`
        );
      }
    }

    return {
      destination: relative,
      existing,
      candidates: comparisons
    };
  });

  const countKind = kind =>
    resources.filter(resource =>
      resource.kind === kind
    ).length;

  const summary = {
    javaFiles: javaPaths.length,
    xmlFiles: xmlPaths.length,
    referencedResources: resources.length,
    physicalImageFiles: images.length,
    physicalPngFiles: allPngs.length,

    distinctPngNames: new Set(
      allPngs.map(image =>
        path.basename(image.source)
      )
    ).size,

    referencedPngResources: countKind("PNG"),
    referencedPngCopies: referencedPngPaths.size,

    unreferencedPhysicalPngs: unreferencedPngs.length,

    unreferencedDistinctPngs: new Set(
      unreferencedPngs.map(image =>
        path.basename(image.source)
      )
    ).size,

    xmlVectors: countKind("XML-vector"),

    xmlShapesAndSelectors:
      countKind("XML-shape-selector"),

    xmlComposites:
      countKind("XML-composite"),

    otherImageResources:
      countKind("other-image"),

    unresolvedResources:
      countKind("unresolved"),

    duplicateGroups:
    duplicateGroups.length,

    pngsOver300KB: allPngs.filter(
      image => image.over300KB
    ).length
  };

  return {
    root,
    snapshot,
    summary,
    resources,
    images,
    duplicateGroups,
    protectedImages,
    unreferencedPngs,

    logoCandidates,
    logoXmlMarkers,

    logoResource: resources.find(resource =>
      resource.key === "drawable:releaf_logo"
    ) ?? null,

    warnings,
    errors
  };
}

function formatFile(file) {
  const dimensions =
    file.width !== null &&
    file.height !== null
      ? `${file.width}x${file.height}`
      : "N/A";

  return [
    file.source,
    `dimensions=${dimensions}`,
    `bytes=${file.bytes}`,
    `sha256=${file.sha256}`,
    file.over300KB ? "OVER 300 KB" : ""
  ].filter(Boolean).join(" | ");
}

export function printAudit(result, detailed = true) {
  console.log("\nANDROID ASSET AUDIT");
  console.log(`Source: ${result.root}`);

  console.table(result.summary);

  console.log("\nRELEAF_LOGO SEARCH");

  const found =
    result.logoResource?.variants.length > 0;

  console.log(
    found
      ? "FOUND exact drawable/releaf_logo"
      : "NOT FOUND as a standalone drawable resource"
  );

  for (const candidate of result.logoCandidates) {
    console.log(`Exact filename candidate: ${candidate}`);
  }

  for (const marker of result.logoXmlMarkers) {
    console.log(
      `XML name marker: ${marker.source}:${marker.line}`
    );
  }

  if (!found) {
    console.log(
      "No replacement logo will be selected."
    );
  }

  console.log("\nDUPLICATE RESOURCE REPORT");

  for (const group of result.duplicateGroups) {
    console.log(`\n${group.key}`);

    for (const variant of group.variants) {
      console.log(formatFile(variant));
    }

    console.log(
      `Identical: ${group.identical ? "YES" : "NO"}`
    );

    console.log(
      `Recommended: ${group.recommended}`
    );

    if (!group.identical) {
      console.log(
        "USER CHOICE REQUIRED. No variant selected."
      );
    }
  }

  console.log("\nPROTECTED WEBSITE IMAGES");

  for (const item of result.protectedImages) {
    console.log(`\n${item.destination}`);

    if (item.existing) {
      console.log(
        `Website: ${formatFile(item.existing)}`
      );
    } else {
      console.log("Website file missing.");
    }

    for (const candidate of item.candidates) {
      console.log(
        `Android: ${formatFile(candidate)}`
      );

      console.log(
        `SHA-256 match: ${candidate.matchesWebsite ? "YES" : "NO"}`
      );
    }

    console.log("Action: NEVER OVERWRITE");
  }

  console.log("\nXML VECTOR REPORT");

  for (const resource of result.resources) {
    for (const vector of resource.vectorReports) {
      console.log(
        `${vector.source} | ${vector.status}`
      );

      console.log(
        JSON.stringify(vector.features)
      );

      if (vector.error) {
        console.log(`ERROR: ${vector.error}`);
      }
    }
  }

  if (detailed) {
    console.log("\nALL REFERENCED RESOURCES");

    for (const resource of result.resources) {
      console.log(
        `\n${resource.key} | ${resource.kind}`
      );

      console.log(
        `Destination: ${resource.image ?? "not an image destination"}`
      );

      for (const variant of resource.variants) {
        console.log(formatFile(variant));
      }

      console.log("Referenced by:");

      for (const use of resource.usedBy) {
        console.log(`  ${use.source}:${use.line}`);
      }
    }

    console.log("\nALL SOURCE IMAGE FILES");

    for (const image of result.images) {
      console.log(formatFile(image));
    }

    console.log("\nUNREFERENCED PNG FILES - EXCLUDED");

    for (const image of result.unreferencedPngs) {
      console.log(formatFile(image));
    }

    console.log(
      "\nXML SHAPES AND SELECTORS - CSS REFERENCE ONLY"
    );

    for (const resource of result.resources.filter(
      item => item.kind === "XML-shape-selector"
    )) {
      console.log(`\n${resource.drawable}`);

      for (const use of resource.usedBy) {
        console.log(`  ${use.source}:${use.line}`);
      }
    }

    console.log(
      "\nXML COMPOSITES - NOT COPIED IN THIS MILESTONE"
    );

    for (const resource of result.resources.filter(
      item => item.kind === "XML-composite"
    )) {
      console.log(resource.key);
    }
  }

  console.log("\nPNG OPTIMIZATION REVIEW");

  console.log(
    "Threshold: greater than 300,000 bytes (300 KB)."
  );

  for (const image of result.images.filter(
    item =>
      item.extension === ".png" &&
      item.over300KB
  )) {
    console.log(formatFile(image));
  }

  console.log(
    "No resizing, conversion, or recompression authorized."
  );

  console.log("\nWARNINGS");

  if (result.warnings.length === 0) {
    console.log("None");
  }

  for (const warning of result.warnings) {
    console.log(`WARNING: ${warning}`);
  }

  console.log("\nERRORS");

  if (result.errors.length === 0) {
    console.log("None");
  }

  for (const error of result.errors) {
    console.log(`ERROR: ${error}`);
  }
}

function main() {
  if (Number(process.versions.node.split(".")[0]) < 18) {
    throw new Error("Node.js 18+ is required.");
  }

  const args = process.argv.slice(2);

  if (
    args.length > 1 ||
    args.some(arg => arg.startsWith("--"))
  ) {
    throw new Error(
      "Usage: node tools/audit_android_assets.mjs [Android source path]"
    );
  }

  const input = args[0] ??
    process.env.RELEAF_ANDROID_SRC;

  const result = auditAndroidAssets(input);

  printAudit(result);

  console.log("\nREAD-ONLY AUDIT");
  console.log("Android files written: 0");
  console.log("Website files written: 0");

  if (result.errors.length > 0) {
    process.exitCode = 1;
    console.log("AUDIT HAS ERRORS");
  } else {
    console.log("AUDIT FINISHED");
  }
}

const executedDirectly =
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
  fileURLToPath(import.meta.url);

if (executedDirectly) {
  try {
    main();
  } catch (error) {
    console.error("\nANDROID ASSET AUDIT FAILED");
    console.error(error.message);
    process.exitCode = 1;
  }
}
