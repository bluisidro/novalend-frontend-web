import Link from 'next/link'
import Button from '../../shared/button.component'

export default function LoginForm() {
  return (
    <div className="min-h-screen w-full bg-linear-to-br from-purple-100 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl mb-50 shadow-2xl p-8 w-full max-w-sm border-2 border-gray-900">
        <div className="text-center mb-8 caret-transparent">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back!
          </h1>
          <p className="text-gray-500 text-sm">
            Sign in and let's get you Funded
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent"
            >
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 pr-10"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-medium text-gray-500 uppercase mb-2"
            >
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 pr-10"
              />
            </div>
          </div>
          <Button className="w-full caret-transparent">Sign in</Button>
        </form>

        <div className="mt-6 text-center space-y-3 caret-transparent">
          <Link href="/forgot-password" className="block text-sm text-gray-500 hover:text-gray-700">
            Forgot your password?
          </Link>
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link href="/register" className="text-blue-500 font-medium hover:text-blue-600">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}