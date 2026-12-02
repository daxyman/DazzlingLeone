// dazzlingleone.com — one Worker for the whole site.
//
// Request flow:
//   1. Old subdomains (420-313.…, impostor.…, www.…) -> 301 redirect to a path on the main domain.
//   2. /api/<app>/…  -> that app's backend code.
//   3. Anything else -> a file from ./public (hub, school pages, games).
//
// To give a new game a backend: write src/<game>-api.js and add one line to APIS.
// To give something a short subdomain: add one line to SUBDOMAINS, then attach the
// subdomain to this Worker in Cloudflare (Domains tab).

import { impostorApi, json } from "./impostor-api.js";

const MAIN_HOST = "dazzlingleone.com";

const SUBDOMAINS = {
  "www": "/",
  "420-313": "/school/420-313/",
  "impostor": "/games/impostor/",
};

const APIS = {
  impostor: impostorApi,
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Subdomain -> path on the main domain (keeps the rest of the path and the query).
    const sub = url.hostname.endsWith("." + MAIN_HOST) ? url.hostname.slice(0, -(MAIN_HOST.length + 1)) : null;
    if (sub && SUBDOMAINS[sub] !== undefined) {
      const target = new URL(SUBDOMAINS[sub] + url.pathname.slice(1) + url.search, "https://" + MAIN_HOST);
      return Response.redirect(target.toString(), 301);
    }

    // 2. APIs
    const m = url.pathname.match(/^\/api\/([a-z0-9-]+)(\/|$)/);
    if (m) {
      const handler = APIS[m[1]];
      if (!handler) return json({ error: "not_found" }, 404);
      try {
        return await handler(request, env, url);
      } catch (err) {
        console.error(err);
        return json({ error: "server_error" }, 500);
      }
    }

    // 3. Static files
    return env.ASSETS.fetch(request);
  },
};
