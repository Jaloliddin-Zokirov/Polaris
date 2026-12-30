// Finds, downloads and reads the O*NET database files used by build-fields.mjs.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

// The O*NET release we build from. docs/DATA.md and the About page credit this exact version,
// so change all three together.
export const ONET_VERSION = "31.1";

const DOWNLOAD_FOLDER = `https://www.onetcenter.org/dl_files/database/db_${ONET_VERSION.replace(".", "_")}_csv/`;

// Git-ignored. One folder per version, so files of an older release are never read by mistake.
const LOCAL_FOLDER = new URL(`./onet-data/${ONET_VERSION}/`, import.meta.url);

// Reads one O*NET CSV file as a list of rows, each row an object keyed by the column names.
// The file is downloaded on first use; put it into scripts/onet-data/<version>/ yourself to work offline.
export async function readOnetTable(fileName) {
  const localFile = new URL(fileName, LOCAL_FOLDER);

  if (!existsSync(localFile)) {
    console.log(`Downloading ${DOWNLOAD_FOLDER}${fileName}`);
    const response = await fetch(DOWNLOAD_FOLDER + fileName);
    if (!response.ok) {
      throw new Error(`Could not download ${fileName}: HTTP ${response.status}`);
    }
    await mkdir(LOCAL_FOLDER, { recursive: true });
    await writeFile(localFile, Buffer.from(await response.arrayBuffer()));
  }

  const [header, ...rows] = parseCsv(await readFile(localFile, "utf8"));
  return rows.map((row) => Object.fromEntries(header.map((column, i) => [column, row[i]])));
}

// Splits CSV text into rows of cells. Handles quoted cells: "a, b" and the doubled quote "".
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let insideQuotes = false;

  // A file may start with a byte-order mark, which would otherwise stick to the first column name.
  const cleanText = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];

    if (insideQuotes) {
      if (char === '"' && cleanText[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        insideQuotes = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      insideQuotes = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") {
      cell += char;
    }
  }
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
}
