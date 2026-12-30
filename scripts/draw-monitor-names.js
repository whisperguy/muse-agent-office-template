#!/usr/bin/env node
// Sorteia os nomes dos dois agentes de monitoramento a cada instalação.
// Nenhum nome de monitoramento é fixo no modelo: as placas geradas são
// "[Nome] - Uso" e "[Nome] - Espaço".
"use strict";

const NAMES = [
  "Alex", "Bia", "Caio", "Duda", "Enzo", "Fefa", "Gael", "Hana",
  "Igor", "Juju", "Kaique", "Lila", "Milo", "Nina", "Otto", "Pia",
  "Ravi", "Sora", "Teo", "Uma", "Vivi", "Wesley", "Xande", "Yara", "Zeca",
];

function drawTwo() {
  const pool = [...NAMES];
  const pick = () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
  return [pick(), pick()];
}

const [usageName, storageName] = drawTwo();
console.log(JSON.stringify({
  usage: { name: usageName, label: `${usageName} - Uso` },
  storage: { name: storageName, label: `${storageName} - Espaço` },
}, null, 2));
