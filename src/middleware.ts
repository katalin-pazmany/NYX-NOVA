import { NextRequest, NextResponse } from "next/server";

// Temporary gate: the whole site sits behind a shared password while the
// business isn't formally registered yet, so the site isn't publicly
// reachable as marketing. Remove this file (and the SITE_PASSWORD env var)
// once that's sorted.
export function middleware(request: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return NextResponse.next(); // fail open if unset, so a missing env var can't lock everyone out

  const auth = request.headers.get("authorization");
  if (auth?.startsWith("Basic ")) {
    const decoded = atob(auth.slice(6));
    const [, suppliedPassword] = decoded.split(":");
    if (suppliedPassword === password) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Nyx Nova"' },
  });
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico|icon.svg).*)",
};
