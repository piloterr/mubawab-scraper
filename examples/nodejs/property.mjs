// Mubawab Property API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node property.mjs

const params = new URLSearchParams({
  "query": "https://www.mubawab.ma/fr/a/8463074/appartement-3-ch-144-m%C2%B2-%C3%A0-vendre-%E2%80%93-palmier-casa",
});

const response = await fetch(`https://api.piloterr.com/v2/mubawab/property?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
