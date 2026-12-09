import fs from "fs";
import path from "path";

for (const route of ["siding", "windows", "gutters", "doors"]) {
  const p = path.join("app", route, "body-html.ts");
  let s = fs.readFileSync(p, "utf8");
  const orig = s;
  s = s.replace(/<sc-if[^>]*>/g, "").replace(/<\/sc-if>/g, "");
  s = s.replace('const html = "</dc-import>\\n\\n\\n', 'const html = "');
  if (s !== orig) {
    fs.writeFileSync(p, s);
    console.log("cleaned", route);
  }
}