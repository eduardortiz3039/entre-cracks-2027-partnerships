#!/usr/bin/env node
// Genera un enlace privado de invitación. Uso: npm run invitacion -- "Nombre Apellido"
import { randomBytes, createHash } from "node:crypto";
const name = process.argv.slice(2).join(" ").trim() || "Nombre Apellido";
const token = randomBytes(32).toString("base64url"); // 256 bits, no predecible
const tokenHash = createHash("sha256").update(token).digest("hex");
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://TU-DOMINIO";
console.log(`\nEnlace privado (envíalo solo a ${name}; no se vuelve a mostrar):\n  ${base}/invitacion/${token}\n`);
console.log("Pega este objeto en INVITATIONS_JSON (arreglo) o en lib/invitations.ts y completa los textos con información real:\n");
console.log(JSON.stringify({
  tokenHash, name, photo: null, photoAuthorized: false,
  trajectory: "", founderMessage: "", reasons: [],
  proposal: { panel: 1, title: "", topics: [] },
  relatedTopics: [], representative: null, schedulingUrl: null, contactEmail: null, whatsapp: null, expiresAt: null,
}, null, 2));
console.log("\nGuarda solo el hash; el token no queda registrado en ningún archivo.\n");
