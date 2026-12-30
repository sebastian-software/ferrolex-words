import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { zipSync } from "fflate";

// Match the Unix permissions and DOS timestamp of the original stored ZIPs.
export function archive(directory: string, path: string) {
  const files = Object.fromEntries(
    readdirSync(directory)
      .sort()
      .map((name) => [name, readFileSync(join(directory, name))]),
  );
  writeFileSync(
    path,
    zipSync(files, {
      level: 0,
      os: 3,
      attrs: 0o100644 << 16,
      mtime: new Date(1980, 0, 1),
    }),
  );
}
