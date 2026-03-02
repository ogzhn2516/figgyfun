import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const isAdmin = req.nextUrl.pathname.startsWith("/admin");

        if (isAdmin && token?.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/account/login?callbackUrl=/admin", req.url));
        }

        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token, req }) => {
                if (req.nextUrl.pathname.startsWith("/admin")) {
                    return !!token;
                }
                if (req.nextUrl.pathname.startsWith("/account/orders")) {
                    return !!token;
                }
                return true;
            },
        },
    }
);

export const config = {
    matcher: ["/admin/:path*", "/account/orders/:path*"],
};
