const j = JSON.parse(require("fs").readFileSync("variant.json", "utf8"));
console.log(
  "active playbook:",
  j.skill_manifest.variant_specific.some((s: any) => s.name === "pricing-playbook"),
);
console.log("planned:", JSON.stringify(j.skill_manifest.planned_v10_1));
