import { NextResponse, type NextRequest } from "next/server";
import { internalEnabled, isAuthorized } from "@/lib/auth";

/** Protege /interno en el servidor. Sin credenciales configuradas => 404. */
export function middleware(req: NextRequest) {
  if (!internalEnabled()) {
    return new NextResponse("Not found", { status: 404 });
  }
  if (!isAuthorized(req.headers.get("authorization"))) {
    return new NextResponse("Autenticación requerida", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Entre Cracks · Interno", charset="UTF-8"', "Cache-Control": "no-store" },
    });
  }
  const res = NextResponse.next();
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = { matcher: ["/interno", "/interno/:path*"] };
