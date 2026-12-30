// Local Figma plugin: draws the two diagrams from docs/ARCHITECTURE.md.
// To change a diagram, edit the DATA section below and run the plugin again.
// Every run adds new frames under the existing content and never deletes anything.

// ---------------------------------------------------------------- DATA

// Each node: [id, group, column, row, title, subtitle]. Rows may be fractions.
// Each edge: [from, to] or [from, to, label].

const MODULE_MAP = {
  title: "Polaris: module map",
  groups: {
    page: { label: "Pages", color: "#E85D9F" },
    component: { label: "Components", color: "#3FB6E8" },
    engine: { label: "Engine", color: "#3FCF7A" },
    data: { label: "Data and content", color: "#6F8CFF" },
  },
  nodes: [
    ["hub", "page", 0, 0, "Hub", "/[locale]"],
    ["play", "page", 0, 1.5, "Play", "/[locale]/play/[world]"],
    ["result", "page", 0, 3.4, "Result", "/[locale]/r/[code]"],
    ["og", "page", 0, 4.6, "Share image", "opengraph-image"],
    ["about", "page", 0, 5.8, "About", "/[locale]/about"],
    ["hubUi", "component", 1, 0, "Hub UI", "components/hub"],
    ["gameUi", "component", 1, 1.5, "Game UI", "components/game"],
    ["resultUi", "component", 1, 3, "Result UI", "components/result"],
    ["messages", "data", 1, 5.8, "UI strings", "messages/*"],
    ["worlds", "data", 2, 0, "World structure", "worlds/*"],
    ["content", "data", 2, 1, "Story texts", "content/worlds/*"],
    ["minis", "component", 2, 2, "Mini-games", "components/game/minigames"],
    ["ui", "component", 2, 3, "Building blocks", "components/ui"],
    ["codec", "engine", 2, 4, "Codec", "engine/codec"],
    ["scoring", "engine", 3, 4, "Scoring", "engine/scoring"],
    ["design", "engine", 4, 0, "Triad design", "engine/design"],
    ["matching", "engine", 4, 4, "Matching", "engine/matching"],
    ["onet", "data", 4, 5.8, "O*NET files", "build time only"],
    ["fields", "data", 5, 4, "Field families", "data/fields.json"],
  ],
  edges: [
    ["hub", "hubUi"],
    ["hubUi", "worlds"],
    ["play", "gameUi"],
    ["gameUi", "minis"],
    ["gameUi", "worlds"],
    ["gameUi", "content"],
    ["gameUi", "codec", "answers"],
    ["play", "result", "code"],
    ["result", "codec"],
    ["codec", "scoring"],
    ["scoring", "matching"],
    ["matching", "fields"],
    ["result", "resultUi"],
    ["og", "codec"],
    ["scoring", "design"],
    ["worlds", "design"],
    ["onet", "fields", "build-fields"],
    ["hubUi", "ui"],
    ["gameUi", "ui"],
    ["resultUi", "ui"],
    ["hub", "messages"],
    ["play", "messages"],
    ["result", "messages"],
    ["about", "messages"],
  ],
};

const TICKET_ORDER = {
  title: "Polaris: ticket order",
  groups: {
    foundation: { label: "A. Foundation", color: "#6F8CFF" },
    game: { label: "B. Game", color: "#3FCF7A" },
    product: { label: "C. Product", color: "#E85D9F" },
    release: { label: "D. Release", color: "#F0A840" },
  },
  nodes: [
    ["t01", "foundation", 0, 2, "T01 Scaffold", "Sonnet 5.6 / medium"],
    ["t03", "foundation", 1, 1, "T03 Engine core", "Fable 5.2 / high"],
    ["t05", "foundation", 1, 2, "T05 Design system", "Fable 5.2 / high"],
    ["t02", "foundation", 1, 3, "T02 Languages", "Sonnet 5.6 / medium"],
    ["t04", "foundation", 2, 0, "T04 Field data", "Fable 5.2 / high"],
    ["t06", "game", 2, 1.5, "T06 Game shell", "Sonnet 5.6 / high"],
    ["t11", "product", 2, 3.5, "T11 Hub and About", "Sonnet 5.6 / high"],
    ["t07", "game", 3, 1, "T07 Mini-games I", "Sonnet 5.6 / medium"],
    ["t08", "game", 3, 2, "T08 Mini-games II", "Sonnet 5.6 / high"],
    ["t09", "game", 4, 1.5, "T09 Caravan world", "Fable 5.2 / high"],
    ["t10", "product", 5, 0, "T10 Result", "Fable 5.2 / high"],
    ["t12", "product", 6, 1.5, "T12 Translations", "Sonnet 5.6 / medium"],
    ["t13", "product", 7, 1.5, "T13 Share and SEO", "Sonnet 5.6 / medium"],
    ["t14", "release", 8, 1.5, "T14 QA", "Sonnet 5.6 / medium"],
    ["t15", "release", 9, 1.5, "T15 Deploy guide", "Haiku 5.5 / low"],
  ],
  edges: [
    ["t01", "t02"],
    ["t01", "t03"],
    ["t01", "t05"],
    ["t03", "t04"],
    ["t03", "t06"],
    ["t05", "t06"],
    ["t06", "t07"],
    ["t06", "t08"],
    ["t07", "t09"],
    ["t08", "t09"],
    ["t04", "t10"],
    ["t09", "t10"],
    ["t02", "t11"],
    ["t05", "t11"],
    ["t10", "t12"],
    ["t11", "t12"],
    ["t12", "t13"],
    ["t13", "t14"],
    ["t14", "t15"],
  ],
};

// ---------------------------------------------------------------- LOOK

const NODE = { width: 220, height: 78, radius: 10 };
const GAP = { column: 110, row: 42 };
const PADDING = 80;
const HEADER = 90; // space for the title
const FOOTER = 90; // space for the legend
const COLOR = {
  background: "#121212",
  node: "#1B1B1F",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  edge: "#7C7C88",
};
const FONT = {
  regular: { family: "Inter", style: "Regular" },
  bold: { family: "Inter", style: "Bold" },
};

// ---------------------------------------------------------------- DRAWING

function solid(hex) {
  const channel = (start) => parseInt(hex.slice(start, start + 2), 16) / 255;
  return [{ type: "SOLID", color: { r: channel(1), g: channel(3), b: channel(5) } }];
}

function addText(parent, text, x, y, size, color, font) {
  const node = figma.createText();
  node.fontName = font;
  node.fontSize = size;
  node.characters = text;
  node.fills = solid(color);
  parent.appendChild(node);
  node.x = x;
  node.y = y;
  return node;
}

function nodePosition(column, row) {
  return {
    x: PADDING + column * (NODE.width + GAP.column),
    y: HEADER + PADDING + row * (NODE.height + GAP.row),
  };
}

function drawNode(parent, node, group) {
  const [, , column, row, title, subtitle] = node;
  const card = figma.createFrame();
  card.name = title;
  card.resize(NODE.width, NODE.height);
  card.cornerRadius = NODE.radius;
  card.fills = solid(COLOR.node);
  card.strokes = solid(group.color);
  card.strokeWeight = 1.5;
  parent.appendChild(card);
  const position = nodePosition(column, row);
  card.x = position.x;
  card.y = position.y;

  addText(card, group.label.toUpperCase(), 14, 10, 9, group.color, FONT.bold);
  addText(card, title, 14, 25, 15, COLOR.text, FONT.bold);
  addText(card, subtitle, 14, 50, 11, COLOR.muted, FONT.regular);
}

// Returns the curve of one edge and the point where its label sits.
function routeEdge(from, to) {
  const start = nodePosition(from[2], from[3]);
  const end = nodePosition(to[2], to[3]);
  const y1 = start.y + NODE.height / 2;
  const y2 = end.y + NODE.height / 2;
  const sameColumn = from[2] === to[2];

  // Nodes in one column are joined by a loop on their left side.
  const x1 = sameColumn ? start.x : start.x + NODE.width;
  const x2 = end.x - 7; // leave room for the arrow head
  const bend = sameColumn ? -50 : GAP.column * 0.6;
  const c1 = x1 + bend;
  const c2 = sameColumn ? x2 + bend : x2 - bend;

  return {
    path: `M ${x1} ${y1} C ${c1} ${y1} ${c2} ${y2} ${x2} ${y2}`,
    arrow: `M ${x2} ${y2 - 4} L ${x2 + 7} ${y2} L ${x2} ${y2 + 4} Z`,
    // Middle point of a cubic curve.
    labelX: (x1 + 3 * c1 + 3 * c2 + x2) / 8,
    labelY: (y1 + y2) / 2,
  };
}

function drawEdges(parent, diagram, nodesById, width, height) {
  const routes = diagram.edges.map(([fromId, toId]) =>
    routeEdge(nodesById[fromId], nodesById[toId]),
  );
  const shapes = routes.map(
    (route) =>
      `<path d="${route.path}" fill="none" stroke="${COLOR.edge}" stroke-width="1.5" stroke-dasharray="5 4"/>` +
      `<path d="${route.arrow}" fill="${COLOR.edge}"/>`,
  );
  const layer = figma.createNodeFromSvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${shapes.join("")}</svg>`,
  );
  layer.name = "Edges";
  parent.appendChild(layer);
  layer.x = 0;
  layer.y = 0;
  return routes;
}

function drawEdgeLabels(parent, diagram, routes) {
  diagram.edges.forEach(([, , label], index) => {
    if (!label) return;
    const text = addText(parent, label, 0, 0, 11, COLOR.text, FONT.regular);
    const pill = figma.createRectangle();
    pill.name = `Label: ${label}`;
    pill.resize(text.width + 14, text.height + 6);
    pill.cornerRadius = 6;
    pill.fills = solid("#2A2A30");
    parent.appendChild(pill);
    pill.x = routes[index].labelX - pill.width / 2;
    pill.y = routes[index].labelY - pill.height / 2;
    parent.appendChild(text); // keep the text above its pill
    text.x = pill.x + 7;
    text.y = pill.y + 3;
  });
}

function drawLegend(parent, diagram, y) {
  let x = PADDING;
  Object.keys(diagram.groups).forEach((id) => {
    const group = diagram.groups[id];
    const count = diagram.nodes.filter((node) => node[1] === id).length;
    const dot = figma.createEllipse();
    dot.resize(12, 12);
    dot.fills = solid(group.color);
    parent.appendChild(dot);
    dot.x = x;
    dot.y = y + 3;
    const text = addText(
      parent,
      `${group.label} (${count})`,
      x + 20,
      y,
      14,
      COLOR.text,
      FONT.regular,
    );
    x = text.x + text.width + 36;
  });
}

function drawDiagram(diagram, y) {
  const lastColumn = Math.max(...diagram.nodes.map((node) => node[2]));
  const lastRow = Math.max(...diagram.nodes.map((node) => node[3]));
  const end = nodePosition(lastColumn, lastRow);
  const width = end.x + NODE.width + PADDING;
  const height = Math.ceil(end.y + NODE.height + FOOTER + PADDING);

  const board = figma.createFrame();
  board.name = diagram.title;
  board.resize(width, height);
  board.fills = solid(COLOR.background);
  board.x = 0;
  board.y = y;

  const nodesById = {};
  diagram.nodes.forEach((node) => {
    nodesById[node[0]] = node;
  });

  addText(board, diagram.title, PADDING, 56, 30, COLOR.text, FONT.bold);
  // Order matters: edges first, so the cards cover the lines behind them.
  const routes = drawEdges(board, diagram, nodesById, width, height);
  diagram.nodes.forEach((node) => drawNode(board, node, diagram.groups[node[1]]));
  drawEdgeLabels(board, diagram, routes);
  drawLegend(board, diagram, height - PADDING - 10);
  return board;
}

async function main() {
  await figma.loadFontAsync(FONT.regular);
  await figma.loadFontAsync(FONT.bold);

  const existing = figma.currentPage.children;
  const top = existing.length ? Math.max(...existing.map((node) => node.y + node.height)) + 120 : 0;

  const modules = drawDiagram(MODULE_MAP, top);
  const tickets = drawDiagram(TICKET_ORDER, top + modules.height + 120);

  figma.viewport.scrollAndZoomIntoView([modules, tickets]);
  figma.closePlugin("Diagrams are ready.");
}

main().catch((error) => figma.closePlugin(`Could not draw the diagrams: ${error.message}`));
