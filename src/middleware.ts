import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAuth = !!token;
    const pathname = req.nextUrl.pathname;
    const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/register");

    // If already authenticated and trying to access auth pages → redirect to dashboard
    if (isAuthPage && isAuth) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // Allow all auth-related pages and API routes
    if (isAuthPage) {
      return NextResponse.next();
    }

    // Protect all other routes
    if (!isAuth) {
      return NextResponse.redirect(new URL("/login", req.url));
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
