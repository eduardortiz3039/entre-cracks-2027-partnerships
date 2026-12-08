import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

/**
 * INVITACIONES PRIVADAS — solo servidor.
 * - El enlace es /invitacion/<token>; el token es aleatorio (≥ 32 caracteres) y NO se guarda:
 *   aquí solo se guarda su hash SHA-256 (`tokenHash`). Si este archivo o la variable se filtran,
 *   los enlaces no se pueden reconstruir.
 * - Las invitaciones se leen de la variable de entorno INVITATIONS_JSON (recomendado, no se sube a git)
 *   y/o de `invitationsData` abajo.
 * - Aquí NO van honorarios ni condiciones negociadas: la invitación solo muestra lo que el invitado puede ver.
 * - Crear una: `npm run invitacion -- "Nombre Apellido"` (imprime el enlace y el bloque a pegar).
 */
export interface Invitation {
  tokenHash: string; // sha256 hex del token
  name: string;
  photo?: string | null; // solo se muestra si photoAuthorized === true
  photoAuthorized?: boolean;
  trajectory: string; // resumen de trayectoria (real, verificado)
  founderMessage: string; // mensaje personal del fundador
  reasons: string[]; // por qué nos interesa su participación
  proposal: { panel: 1 | 2; title: string; topics: string[] }; // conversación propuesta
  relatedTopics?: string[];
  representative?: { name: string; email: string } | null;
  schedulingUrl?: string | null;
  contactEmail?: string | null;
  whatsapp?: string | null;
  expiresAt?: string | null; // ISO; después de esta fecha el enlace deja de funcionar
}

/** Invitaciones locales (vacío por defecto: no se inventan invitados). */
const invitationsData: Invitation[] = [];

const sha = (s: string) => createHash("sha256").update(s).digest();

function load(): Invitation[] {
  const out = [...invitationsData];
  const raw = process.env.INVITATIONS_JSON;
  if (raw) {
    try {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) out.push(...(arr as Invitation[]));
    } catch { /* JSON inválido: se ignora; ninguna invitación queda accesible */ }
  }
  return out;
}

/** Busca una invitación por token. Comparación en tiempo constante, sin salida anticipada. */
export function findInvitation(token: string): Omit<Invitation, "tokenHash"> | null {
  if (!/^[A-Za-z0-9_-]{32,128}$/.test(token)) return null;
  const given = sha(token);
  let found: Invitation | null = null;
  for (const inv of load()) {
    if (!inv?.tokenHash || !/^[a-f0-9]{64}$/i.test(inv.tokenHash)) continue;
    const ok = timingSafeEqual(given, Buffer.from(inv.tokenHash, "hex"));
    if (ok) found = inv;
  }
  if (!found) return null;
  if (found.expiresAt && Date.now() > Date.parse(found.expiresAt)) return null;
  const { tokenHash: _omit, ...safe } = found;
  return safe;
}
