#!/usr/bin/env bash
# Mubawab Property API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./property.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/mubawab/property" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.mubawab.ma/fr/a/8463074/appartement-3-ch-144-m%C2%B2-%C3%A0-vendre-%E2%80%93-palmier-casa
