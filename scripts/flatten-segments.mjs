// Next 16 static export writes prefetch segments as __next.X/a/b/__PAGE__.txt,
// but the router requests __next.X.a.b.__PAGE__.txt. Static hosts can't rewrite,
// so copy each segment file to the dotted name next to its folder.
import { copyFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'out';
let n = 0;

function files(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory() || name === '_next') continue;
    if (name.startsWith('__next.')) {
      for (const f of files(p)) {
        copyFileSync(f, join(dir, `${name}.${relative(p, f).split(sep).join('.')}`));
        n++;
      }
    } else {
      walk(p);
    }
  }
}

walk(OUT);
console.log(`flatten-segments: ${n} files`);
