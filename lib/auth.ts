/**
 * Autenticación mínima (HTTP Basic) para el modo interno.
 * Compatible con Edge runtime (middleware) y Node. Sin dependencias.
 * Si INTERNAL_USER o INTERNAL_PASSWORD no existen => el módulo interno queda DESHABILITADO.
 */
export function internalEnabled(): boolean {
  return Boolean(process.env.INTERNAL_USER && process.env.INTERNAL_PASSWORD);
}

function safeEqual(a: string, b: string): boolean {
  // Comparación en tiempo constante (suficiente para este caso de uso).
  let diff = a.length ^ b.length;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export function isAuthorized(authHeader: string | null | undefined): boolean {
  if (!internalEnabled() || !authHeader) return false;
  const [scheme, encoded] = authHeader.split(" ");
  if (scheme !== "Basic" || !encoded) return false;
  let decoded = "";
  try {
    const bin = atob(encoded);
    decoded = decodeURIComponent(
      Array.from(bin).map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join("")
    );
  } catch {
    return false;
  }
  const idx = decoded.indexOf(":");
  if (idx < 0) return false;
  const user = decoded.slice(0, idx);
  const pass = decoded.slice(idx + 1);
  const okUser = safeEqual(user, process.env.INTERNAL_USER as string);
  const okPass = safeEqual(pass, process.env.INTERNAL_PASSWORD as string);
  return okUser && okPass;
}
