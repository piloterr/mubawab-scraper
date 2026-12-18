<p align="center">
  <a href="https://www.piloterr.com"><img src="images/banner.png" alt="Mubawab Scraper API by Piloterr – scrape Mubawab data as JSON" width="100%"></a>
</p>

# Mubawab Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Mubawab Scraper API** lets you extract public data from Mubawab as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Mubawab Property API** — Read one Mubawab home from its listing URL, with price, location, size, and seller.
- **Mubawab Search API** — List Mubawab homes for sale in Morocco from a city name or a search URL, with price and location.

Use it for listing monitoring, price benchmarks, stock sourcing or market analytics on second-hand and vehicle marketplaces.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Mubawab Property API](#mubawab-property-api) | `/v2/mubawab/property` | 100 | Read one Mubawab home from its listing URL, with price, location, size, and seller. |
| [Mubawab Search API](#mubawab-search-api) | `/v2/mubawab/search` | 100 | List Mubawab homes for sale in Morocco from a city name or a search URL, with price and location. |

## Table of contents

- [How it works](#how-it-works)
- [Mubawab Property API](#mubawab-property-api)
- [Mubawab Search API](#mubawab-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Mubawab Property API

Read one Mubawab home from its listing URL, with price, location, size, and seller.

`GET | POST https://api.piloterr.com/v2/mubawab/property` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Mubawab property URL. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/mubawab/property",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://www.mubawab.ma/fr/a/8463074/appartement-3-ch-144-m%C2%B2-%C3%A0-vendre-%E2%80%93-palmier-casa",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type MubawabProperty = {
  id?: string;
  url?: string;
  city?: string;
  image?: string;
  price?: number;
  rooms?: number;
  title?: string;
  images?: string[];
  bedrooms?: number;
  currency?: string;
  features?: string[];
  location?: string;
  bathrooms?: number;
  posted_at?: string;
  attributes?: {
    name?: string;
    value?: string;
  }[];
  surface_m2?: number;
  updated_at?: string;
  description?: string;
  seller_name?: string;
  neighborhood?: string;
  price_display?: string;
  property_type?: string;
};

const params = new URLSearchParams({
  "query": "https://www.mubawab.ma/fr/a/8463074/appartement-3-ch-144-m%C2%B2-%C3%A0-vendre-%E2%80%93-palmier-casa",
});

const response = await fetch(`https://api.piloterr.com/v2/mubawab/property?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as MubawabProperty;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/mubawab/property
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://www.mubawab.ma/fr/a/8463074/appartement-3-ch-144-m%C2%B2-%C3%A0-vendre-%E2%80%93-palmier-casa"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "id": "8463074",
  "url": "https://www.mubawab.ma/fr/a/8463074/appartement-3-ch-144-m%C2%B2-%C3%A0-vendre-%E2%80%93-palmier-casa",
  "city": "Casablanca",
  "image": "https://www.mubawab-media.com/ad/8/463/074F/h/WhatsApp_Image_2026-12-01_at_18.34.47_9ed11ce7_83841348.jpg",
  "price": 3400000,
  "rooms": 5,
  "title": "Appartement 3 ch. 144 m² à vendre – Palmier, Casa",
  "images": [
    "https://www.mubawab-media.com/ad/8/463/074F/h/WhatsApp_Image_2026-12-01_at_18.34.47_9ed11ce7_83841348.jpg",
    "https://www.mubawab-media.com/ad/8/463/074F/h/WhatsApp_Image_2026-12-01_at_18.34.49_c7dc8ca1_83841349.jpg"
  ],
  "bedrooms": 3,
  "currency": "MAD",
  "features": [
    "Terrasse 23 m²",
    "Garage 1 Place"
  ],
  "location": "Palmier, Casablanca",
  "bathrooms": 3,
  "posted_at": "2026-12-01",
  "attributes": [
    {
      "name": "Type de bien",
      "value": "Appartement"
    },
    {
      "name": "Etat",
      "value": "Bon état / habitable"
    }
  ],
  "surface_m2": 144,
  "updated_at": "2026-12-16",
  "description": "Appartement de 144 m² à vendre à Palmier, Casablanca.\n\nDécouvrez ce somptueux appartement de 144 m² situé au cœur du prestigieux quartier…",
  "seller_name": "example",
  "neighborhood": "Palmier",
  "price_display": "3 400 000 DH",
  "property_type": "Appartement"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `id` | string |  |
| `url` | string |  |
| `city` | string |  |
| `image` | string |  |
| `price` | integer |  |
| `rooms` | integer |  |
| `title` | string |  |
| `images` | string[] |  |
| `bedrooms` | integer |  |
| `currency` | string |  |
| `features` | string[] |  |
| `location` | string |  |
| `bathrooms` | integer |  |
| `posted_at` | string |  |
| `attributes[]` | object[] |  |
| `attributes[].name` | string |  |
| `attributes[].value` | string |  |
| `surface_m2` | integer |  |
| `updated_at` | string |  |
| `description` | string |  |
| `seller_name` | string |  |
| `neighborhood` | string |  |
| `price_display` | string |  |
| `property_type` | string |  |

## Mubawab Search API

List Mubawab homes for sale in Morocco from a city name or a search URL, with price and location.

`GET | POST https://api.piloterr.com/v2/mubawab/search` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | City name or a Mubawab search URL. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/mubawab/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "casablanca",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type MubawabSearch = {
  results?: {
    id?: string;
    url?: string;
    image?: string;
    price?: number;
    rooms?: number;
    title?: string;
    bedrooms?: number;
    features?: string[];
    location?: string;
    bathrooms?: number;
    surface_m2?: number;
    description?: string;
    price_display?: string;
  }[];
  pagination?: {
    next?: string;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "casablanca",
});

const response = await fetch(`https://api.piloterr.com/v2/mubawab/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as MubawabSearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/mubawab/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "casablanca"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "id": "8463074",
      "url": "https://www.mubawab.ma/fr/a/8463074/appartement-3-ch-144-m%C2%B2-%C3%A0-vendre-%E2%80%93-palmier-casa",
      "image": "https://www.mubawab-media.com/ad/8/463/074F/m/WhatsApp_Image_2026-12-01_at_18.34.49_c7dc8ca1_83841349.avif",
      "price": 3400000,
      "rooms": 5,
      "title": "Appartement 3 ch. 144 m² à vendre – Palmier, Casa",
      "bedrooms": 3,
      "features": [
        "Terrasse",
        "Garage"
      ],
      "location": "Palmier, Casablanca",
      "bathrooms": 3,
      "surface_m2": 144,
      "description": "Appartement de 144 m² à vendre à Palmier, Casablanca. Découvrez ce somptueux appartement de 144 m² situé au cœur du prestigieux quartier …",
      "price_display": "3 400 000 DH"
    }
  ],
  "pagination": {
    "next": "https://www.mubawab.ma/fr/ct/casablanca/immobilier-a-vendre:p:2",
    "page": 1,
    "per_page": 33,
    "total_pages": 215,
    "total_results": 6648
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] |  |
| `results[].id` | string |  |
| `results[].url` | string |  |
| `results[].image` | string |  |
| `results[].price` | integer |  |
| `results[].rooms` | integer |  |
| `results[].title` | string |  |
| `results[].bedrooms` | integer |  |
| `results[].features` | string[] |  |
| `results[].location` | string |  |
| `results[].bathrooms` | integer |  |
| `results[].surface_m2` | integer |  |
| `results[].description` | string |  |
| `results[].price_display` | string |  |
| `pagination` | object |  |
| `pagination.next` | string |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | integer |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Property | Search |
|---|---|---|
| cURL (Bash) | [`property`](examples/curl/property.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`property`](examples/php/property.php) | [`search`](examples/php/search.php) |
| C# | [`property`](examples/csharp/Property.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`property`](examples/go/property.go) | [`search`](examples/go/search.go) |
| Java | [`property`](examples/java/PropertyExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`property`](examples/ruby/property.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`property`](examples/nodejs/property.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Listing monitoring** — Get alerted when new ads matching your criteria are published.
- **Price benchmarks** — Compute market prices per model, category or location.
- **Sourcing** — Find stock, vehicles, parts or equipment faster than manual browsing.
- **Market analytics** — Measure supply, turnover and pricing trends over time.
- **Data products** — Feed valuation models and dashboards with structured listings.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — Mubawab plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Mubawab?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/mubawab/property` **100**, `/v2/mubawab/search` **100**. See the [Piloterr website](https://www.piloterr.com) for plans.

### What data does the Mubawab API return?

Each endpoint returns structured JSON: **Mubawab Property** — `id`, `url`, `city`, `image`, `price`, `rooms`; **Mubawab Search** — `results[]`, `results[].id`, `results[].url`, `results[].image`, `results[].price`, `results[].rooms`.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [Aqar Scraper API](https://github.com/piloterr/aqar-scraper)
- [Automobile.tn Scraper API](https://github.com/piloterr/automobiletn-scraper)
- [Autoplius Scraper API](https://github.com/piloterr/autoplius-scraper)
- [AutoScout24 Scraper API](https://github.com/piloterr/autoscout24-scraper)
- [Autotalli Scraper API](https://github.com/piloterr/autotalli-scraper)
- [Autotrader Scraper API](https://github.com/piloterr/autotrader-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library).
- 🔑 [Get your API key](https://app.piloterr.com).

---

<p align="center">
  <a href="https://www.piloterr.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Mubawab is a trademark of its respective owner. This repository is not affiliated with or endorsed by Mubawab. Examples are released under the MIT license.</sub>
