// SPDX-License-Identifier: AGPL-3.0-or-later

import { mkdir, writeFile } from "node:fs/promises";

import {
  consentGaps,
  deliveryPosture,
  flowLane,
  payload,
  summary,
  verification
} from "../src/services/klaviyoFlowConsentAuditService.js";
import {
  renderConsentGaps,
  renderDeliveryPosture,
  renderDocs,
  renderFlowLane,
  renderNotFound,
  renderOverview,
  renderValidation
} from "../src/services/render.js";

const descriptions: Record<string, string> = {
  "/flow-lane": "Sample Klaviyo flows by owner, status and next action, built on synthetic data.",
  "/consent-gaps": "Consent gaps by severity, owner and subject, built on synthetic sample data.",
  "/delivery-posture": "Delivery packets with blockers and decision notes, built on synthetic sample data.",
  "/verification": "What this demonstration does and does not claim about its synthetic consent data.",
  "/docs": "Routes, JSON payloads and command-line use for the Klaviyo Flow Consent Audit sample.",
};

function describe(route: string, html: string) {
  const text = descriptions[route.replace(/\\/g, "/")];
  return text ? html.replace(/((?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"/g, `$1${text}"`) : html;
}

async function writePage(route: string, html: string) {
  const directory = route === "/" ? "site" : `site${route}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, describe(route, html), "utf8");
}

async function writeJson(name: string, value: unknown) {
  await mkdir("site/api", { recursive: true });
  await writeFile(`site/api/${name}.json`, JSON.stringify(value, null, 2), "utf8");
}

await writePage("/", renderOverview());
await writePage("/flow-lane", renderFlowLane());
await writePage("/consent-gaps", renderConsentGaps());
await writePage("/delivery-posture", renderDeliveryPosture());
await writePage("/verification", renderValidation());
await writePage("/docs", renderDocs());

await writeFile("site/404.html", renderNotFound(), "utf8");

await writeJson("summary", summary());
await writeJson("flow-lane", flowLane());
await writeJson("consent-gaps", consentGaps());
await writeJson("delivery-posture", deliveryPosture());
await writeJson("verification", verification());
await writeJson("sample", payload());
