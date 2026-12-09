import fs from "fs";
import path from "path";

const TARGETS = [
  "roofing/repair/RoofingRepairContent.tsx",
  "roofing/replacement/RoofingReplacementContent.tsx",
  "roofing/inspection/RoofingInspectionContent.tsx",
  "roofing/asphalt/RoofingAsphaltContent.tsx",
  "roofing/metal/RoofingMetalContent.tsx",
  "roofing/clay-tile/RoofingClayTileContent.tsx",
  "roofing/solar/RoofingSolarContent.tsx",
  "siding/inspection/SidingInspectionContent.tsx",
  "siding/vinyl/SidingVinylContent.tsx",
  "siding/fiber-cement/SidingFiberCementContent.tsx",
  "siding/composite/SidingCompositeContent.tsx",
  "windows/inspection/WindowsInspectionContent.tsx",
];

for (const rel of TARGETS) {
  const p = path.join("app", rel);
  let s = fs.readFileSync(p, "utf8");
  s = s.replace(/\s*<\/?>\s*/g, "");
  s = s.replace(/\n<\/div>\s*\n\s*<\/div>\s*\n\s*\);/g, "\n</div>\n  );");
  s = s.replace(
    /(<Link className="mc"[\s\S]*?)<\/a>/g,
    "$1</Link>"
  );
  s = s.replace(
    /<sc-if value=\{(\w+)\.img\}[^>]*><img([\s\S]*?)\/><\/\>\) : null\}/g,
    "{$1.img ? (<img$2 />) : null}"
  );
  s = s.replace(
    /<sc-if value=\{(\w+)\.img\}[^>]*><img([\s\S]*?)\/><\/\>\) : null\}/g,
    "{$1.img ? (<img$2 />) : null}"
  );
  // broken partial sc-if conversion
  s = s.replace(
    /<sc-if value=\{(\w+)\.img\}[^>]*><img ([^/]*)\/>\)<\/\>\) : null\}/g,
    "{$1.img ? (<img $1 />) : null}"
  );
  s = s.replace(
    /<sc-if value=\{(\w+)\.img\}[^>]*><img src=\{(\w+)\.img\} alt=\{(\w+)\.name\} style=\{([^}]+)\} \/><\/\>\) : null\}/g,
    "{$2.img ? (<img src={$2.img} alt={$3.name} style={{$4}} />) : null}"
  );
  s = s.replace(
    /<sc-if value=\{(\w+)\.img\} hint-placeholder-val="\{data\.true\}"><img src=\{(\w+)\.img\} alt=\{(\w+)\.name\} style=\{([^}]+)\} \/><\/\>\) : null\}/g,
    "{$2.img ? (<img src={$2.img} alt={$3.name} style={{$4}} />) : null}"
  );
  fs.writeFileSync(p, s);
  console.log("repaired", rel);
}