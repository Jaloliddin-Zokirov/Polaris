// Draws the PNG and ICO icons from the same pole star as src/app/icon.svg.
// Run after changing the icon: node scripts/build-icons.mjs
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { ImageResponse } from "next/og.js";

const root = new URL("../", import.meta.url);
const svg = await readFile(new URL("src/app/icon.svg", root), "utf8");
// Phones round the corners themselves, so the PNG icons are full squares.
const square = svg.replace(' rx="5"', "");

async function drawPng(source, size) {
  const src = `data:image/svg+xml;base64,${Buffer.from(source).toString("base64")}`;
  const image = createElement("img", { src, width: size, height: size });
  const response = new ImageResponse(image, { width: size, height: size });
  return Buffer.from(await response.arrayBuffer());
}

// An .ico file may hold a PNG as it is: a 6-byte header and a 16-byte entry in front of it.
function toIco(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(size, 6); // width
  header.writeUInt8(size, 7); // height
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(header.length, 18); // where the PNG starts
  return Buffer.concat([header, png]);
}

await writeFile(new URL("src/app/apple-icon.png", root), await drawPng(square, 180));
await writeFile(new URL("public/icons/icon-192.png", root), await drawPng(square, 192));
await writeFile(new URL("public/icons/icon-512.png", root), await drawPng(square, 512));
await writeFile(new URL("src/app/favicon.ico", root), toIco(await drawPng(svg, 48), 48));
