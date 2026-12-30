#!/usr/bin/env node
// Varredura local por padrões de token/segredo e campos pessoais.
// Rode antes de enviar qualquer arquivo: node scripts/privacy-check.js [pasta]
// Sai com código 1 se encontrar algo suspeito.
"use strict";
const fs = require("fs");
const path = require("path");

const root = process.argv[2] || ".";
const SKIP_DIRS = new Set([".git", "node_modules"]);
const SELF = path.resolve(__filename);

const PATTERNS = [
  ["token estilo GitHub", new RegExp("gh" + "[pousr]_[A-Za-z0-9]{20,}")],
  ["chave estilo AWS", new RegExp("AK" + "IA[0-9A-Z]{16}")],
  ["chave privada", new RegExp("BEGIN [A-Z ]*PRIVATE" + " KEY")],
  ["segredo atribuído", /(api[_-]?key|token|secret|password|senha)\s*[:=]\s*["'][^"']{8,}["']/i],
  ["e-mail", /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/],
  ["documento formatado", /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/],
  ["telefone formatado", /\(\d{2}\)\s?9?\d{4}-\d{4}/],
];

let findings = 0;
function scan(file) {
  if (path.resolve(file) === SELF) return;
  let text;
  try { text = fs.readFileSync(file, "utf8"); } catch { return; }
  for (const [label, re] of PATTERNS) {
    if (re.test(text)) {
      console.log(`SUSPEITO (${label}): ${file}`);
      findings++;
    }
  }
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile()) scan(full);
  }
}
walk(root);
if (findings > 0) {
  console.log(`privacy-check: ${findings} achado(s). Não envie antes de revisar.`);
  process.exit(1);
}
console.log("privacy-check: nenhum padrão suspeito encontrado.");
