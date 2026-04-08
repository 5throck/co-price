import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAuth = !!token;
    const pathname = req.nextUrl.pathname;
    const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/register");

    const isAdmin = token?.role === "ADMIN";

    // 1. Unauthenticated users can only access /login, /register, and SSO entry points
    if (!isAuth) {
      if (isAuthPage || pathname.startsWith("/api/auth")) {
        return NextResponse.next();
      }
      return NextResponse.redirect(new URL("/login", req.url));
    }

    // 2. Already authenticated users shouldn't see auth pages
    if (isAuthPage) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // 3. Security: Mandatory Password Change
    if (token?.mustChangePassword && pathname !== "/admin/change-password" && !pathname.startsWith("/api")) {
      return NextResponse.redirect(new URL("/admin/change-password", req.url));
    }

    // 4. Role-Based Navigation Guard
    const userOnlyPaths = ["/onboarding", "/companies", "/projects"];
    if (isAdmin && userOnlyPaths.some(p => pathname.startsWith(p))) {
      return NextResponse.redirect(new URL("/admin/dashboard", req.url));
    }

    // 5. Protected Role Routes: /admin is for Admins only
    if (pathname.startsWith("/admin") && !isAdmin) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // 6. Project Access: Only for approved users (except admins)
    if (!isAdmin && token?.status !== "APPROVED" && pathname !== "/pending" && !pathname.startsWith("/api")) {
      return NextResponse.redirect(new URL("/pending", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: () => true, // Let the middleware function handle all authorization logic
    },
  }
);

export const config = {
  matcher: [
    // Match all routes EXCEPT static files, Next.js internals, and API routes
    "/((?!api/|_next/static|_next/image|favicon.ico).*)",
  ],
};
