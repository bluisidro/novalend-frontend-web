import Link from 'next/link'
import Button from '../../shared/button.component'

export default function ForgotPasswordForm() {
  return (
    <div className="min-h-screen w-full bg-linear-to-br from-purple-100 via-blue-50 to-purple-50 flex items-center justify-center p-4 ">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm border-2 border-gray-900 -translate-y-15">
        <div className="text-center mb-8 caret-transparent">
          <h1 className="text-2xl font-bold text-gray-900 mb-2 ">
            Forgot your password?
          </h1>
          <p className="text-gray-500 text-sm">
            No worries! Just enter your email and we'll send you a reset link.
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
                required
              />
            </div>
          </div>

          <Button className="w-full caret-transparent">
            Send Reset Link
          </Button>
        </form>

        <div className="mt-6 text-center caret-transparent">
          <p className="text-sm text-gray-600">
            Remembered your password?{' '}
            <Link href="/login" className="text-blue-500 font-medium hover:text-blue-600">
              Back to Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}