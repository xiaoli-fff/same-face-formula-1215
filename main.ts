// One Formula, Same Face — reusable AI image recipe, 1-1000 chars.
// Silas Venn is locked by five asymmetric anchors (heterochromia, brow scar,
// silver temple streak, offset cleft, chipped incisor) so mirror-flips and
// likeness drift are checkable; style/light are pinned by hex palette,
// Kelvin pair, key/rim geometry and shadow direction.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Ordered sections: lock instruction, face, style/light, reusable template,
// three scenes proving the lock, then the runnable pass/fail checklist.
interface Section {
  name: "lock" | "face" | "style" | "template" | "scenes" | "check";
  text: string;
}

const SECTIONS: readonly Section[] = [
  { name: "lock", text: "SILAS LOCK:FACE+STYLE verbatim;vary{slots}." },
  {
    name: "face",
    text: "FACE Silas Venn,34M:long-rect H:W1.45:1,square jaw,cleft4mm L-midline;deep eyes1.1w apart,L amber/R grey-green iris,straight brows,crescent scar R brow-tail;straight nose,narrow lips,chipped upper-L incisor;olive,pores,stubble;black crop,M-hairline,silver L-temple streak(anatomical L/R).",
  },
  {
    name: "style",
    text: "STYLE+LIGHT photo,35mm grain;#1E2A32 #C98A2D #E8DCC3 #6E2B2B only;key3200K45°cam-L/30°up,rim5600K cam-R,shadow4-5o'clock,4:1 key:fill.",
  },
  {
    name: "template",
    text: "TEMPLATE [FACE]+[STYLE]+{POSE=3/4 waist-up}+{WARDROBE=shirt+apron}+{SCENE=clock shop}+{CAM=85mm f/2.8};seed417209,ID-ref.85,style-ref.60,CFG5.5,32steps.NEG filter,younger,symmetric iris,extra fingers,text,new colours.",
  },
  {
    name: "scenes",
    text: "SCENES 1 tower-clock repair,50mm,apron 2 rain-market gears,35mm full-body,coat 3 rooftop bell dawn,85mm close-up,sleeves.",
  },
  {
    name: "check",
    text: "CHECK pass/fail:ratio1.45±.05,scar/streak sides,irises,tooth/mirror-drift;5fingers/fused;key-L,rim-R,3200/5600K/flipped;ΔE≤8,grain/palette-creep,plastic.Fail→seed+1.New:swap FACE.",
  },
];

function buildEntry(sections: readonly Section[] = SECTIONS): string {
  return sections.map((section) => section.text).join("\n");
}

// Gate checks, evaluated in order; the first failure aborts the write.
const CHECKS: ReadonlyArray<{ ok: (e: string) => boolean; message: (e: string) => string }> = [
  {
    ok: (e) => e.length >= 1 && e.length <= 1000,
    message: (e) => `entry must be 1-1000 chars, got ${e.length}`,
  },
  { ok: (e) => e === e.trim(), message: () => "leading/trailing whitespace" },
  ...["Silas Venn", "TEMPLATE", "SCENES", "CHECK", "seed417209"].map((needle) => ({
    ok: (e: string) => e.includes(needle),
    message: () => `missing ${needle}`,
  })),
];

function validate(entry: string): void {
  for (const check of CHECKS) {
    if (!check.ok(entry)) throw new Error(check.message(entry));
  }
}

function main(): void {
  const entry = buildEntry();
  validate(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
}

main();
