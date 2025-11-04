import { GetServerSidePropsContext } from "next"
import { getServerSession } from "next-auth"
import { authOptions } from "@/libs/auth"
import { SocialLogin } from "@/components/auth/social-login"

export const getServerSideProps = async (context: GetServerSidePropsContext) => {
  const session = await getServerSession(context.req, context.res, authOptions)
  
  //redirect to home if user logged in
  if (session) {
    return {
      redirect: {
        destination: "/", 
        permanent: false, 
      },
    }
  }
  return {
    props: { hideHeader: true },
  }
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-8 -right-4 w-72 h-72 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl px-8 py-6 w-full max-w-md border border-white/20">
        {/* Logo with animation */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-md opacity-30 animate-pulse"></div>
            <img 
              src="/avatar.png" 
              alt="Logo" 
              className="relative w-20 h-20 object-contain rounded-full shadow-lg transform hover:scale-110 transition-transform duration-300"
            />
          </div>
        </div>

        {/* Title with gradient */}
        <h1 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          Welcome Back
        </h1>
        <p className="text-center text-gray-500 mb-6 font-medium">
          Sign in to continue to your account
        </p>

        {/* Social Login Buttons */}
        <SocialLogin />

        {/* Enhanced Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-1 border-gray-200" />
          <span className="mx-4 text-gray-400 text-sm font-medium bg-white px-2">or</span>
          <hr className="flex-1 border-gray-200" />
        </div>

        {/* Enhanced form */}
        <form className="space-y-4">
          <div className="relative">
            <input 
              type="email"
              placeholder="Email"
              className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white"
            />
          </div>
          <div className="relative">
            <input 
              type="password"
              placeholder="Password"
              className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white"
            />
          </div>
          
          {/* Forgot password link */}
          <div className="flex justify-end">
            <a href="/auth/forgot-password" className="text-xs text-blue-600 hover:text-blue-800 font-medium hover:underline transition-colors">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl py-3 hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Sign In
          </button>
        </form>

        {/* Enhanced Footer */}
        <p className="text-center text-gray-500 text-xs mt-5">
          Don&apos;t have an account?{" "}
          <a href="/auth/register" className="text-blue-600 hover:text-blue-800 font-semibold hover:underline transition-colors">
            Sign up
          </a>
        </p>
      </div>
    </div>
  )
}