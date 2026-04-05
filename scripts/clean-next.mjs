import { rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const nextDir = join(process.cwd(), ".next");
if (existsSync(nextDir)) {
  rmSync(nextDir, { recursive: true, force: true });
  console.log("Carpeta .next eliminada. Ejecuta: npm run dev");
} else {
  console.log("No existe .next, nada que limpiar.");
}
