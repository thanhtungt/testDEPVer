import { withAuth } from "next-auth/middleware"

export const config = {
  matcher: [
     "/((?!login|api/auth|_next|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)).*)",
  ],
}

export default withAuth({
  callbacks: {
    // only allow user logged in
    authorized: ({ token }) => !!token,
  },
  pages: {
    signIn: "/login", // redirect if user hasn't logged in yet
  },
})

