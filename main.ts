// Prints the sponsored bounty named in BOUNTY.json beside this file.
// The data file is resolved from this module location, never from the
// process working directory, so the program works from any directory.
import { readFileSync } from "node:fs";

type Bounty = {
  slug: string;
  title: string;
  entryFeeUsd?: number;
  paidPlaces?: number;
  note?: string;
};

function loadBounty(): Bounty {
  const path = new URL("./BOUNTY.json", import.meta.url);
  const raw = readFileSync(path, "utf8");
  const data = JSON.parse(raw) as Bounty;
  if (!data.slug || !data.title) {
    throw new Error("BOUNTY.json must name a slug and a title");
  }
  return data;
}

function describe(bounty: Bounty): string[] {
  const lines = [`slug: ${bounty.slug}`, `title: ${bounty.title}`];
  if (typeof bounty.entryFeeUsd === "number") {
    lines.push(`entry fee: $${bounty.entryFeeUsd.toFixed(2)}`);
  }
  if (typeof bounty.paidPlaces === "number") {
    lines.push(`paid places: top ${bounty.paidPlaces}`);
  }
  if (bounty.note) {
    lines.push(`note: ${bounty.note}`);
  }
  lines.push(`url: https://make.fun/bounties/${bounty.slug}`);
  return lines;
}

const bounty = loadBounty();
for (const line of describe(bounty)) {
  console.log(line);
}
