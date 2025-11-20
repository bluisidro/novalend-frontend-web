import Link from 'next/link'
import Button from '../../shared/button.component'

export default function RegisterForm() {
  return (
    <div className="min-h-screen w-full bg-linear-to-br from-purple-100 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-4 w-full max-w-[766px] border-2 border-gray-900 mx-10">
        <div className="text-center mb-8 caret-transparent">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Create your account
          </h1>
          <p className="text-gray-500 text-sm">
            Join us and get funded today
          </p>
        </div>

        <form>
          <div className='flex flex-col md:flex-row gap-4 mb-4'>
            <div className="w-full md:w-2/5">
              <label htmlFor="firstName" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                required
                placeholder="John"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="w-full md:w-1/5">
              <label htmlFor="middleName" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                Middle Name
              </label>
              <input
                type="text"
                id="middleName"
                placeholder="Lee"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="w-full md:w-2/5">
              <label htmlFor="lastName" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                required
                placeholder="Doe"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="address" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
              Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="address"
              required
              placeholder="123 Main St, City, State 12345"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-4 mt-4">
            <div className="w-full md:w-1/2">
              <label htmlFor="email" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="w-full md:w-1/2">
              <label htmlFor="phone" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                required
                placeholder="+1 (555) 123-4567"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="w-full md:w-1/2">
              <label className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                Gender <span className="text-red-500">*</span>
              </label>
              <select
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 appearance-none bg-white h-12"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>

            <div className="w-full md:w-1/2">
              <label htmlFor="birthday" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                Birthday <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="birthday"
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 h-12"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="w-full md:w-1/2">
              <label htmlFor="password" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                id="password"
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="w-full md:w-1/2">
              <label htmlFor="confirmPassword" className="block text-xs font-medium text-gray-500 uppercase mb-2 caret-transparent">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                id="confirmPassword"
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <Button className="w-full mt-6 caret-transparent">Sign up</Button>
        </form>

        <div className="mt-6 text-center caret-transparent">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-500 font-medium hover:text-blue-600">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}