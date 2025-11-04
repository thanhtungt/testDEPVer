import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { ReactNode } from 'react'

// Types
interface ButtonConfig {
  text: string
  action: string
}

interface ErrorConfig {
  title: string
  description: string
  reasons?: string[]
  primaryButton: ButtonConfig
  secondaryButton?: ButtonConfig
  redirectTo?: string | null
  iconColor: 'red' | 'orange' | 'yellow' | 'blue' | 'green'
  bgColor: 'red' | 'orange' | 'yellow' | 'blue' | 'green'
}

interface ErrorPageProps {
  errorType?: keyof typeof ERROR_CONFIGS
  customConfig?: ErrorConfig
}

// Error configurations
const ERROR_CONFIGS: Record<string, ErrorConfig> = {
  'login-failed': {
    title: 'Login Failed',
    description: 'Invalid login credentials. Please check your username and password and try again.',
    reasons: [
      'Incorrect username or email',
      'Wrong password',
      'Account has been locked or disabled'
    ],
    primaryButton: { text: 'Try Again', action: '/login' },
    secondaryButton: { text: 'Forgot Password?', action: '/forgot-password' },
    redirectTo: '/login',
    iconColor: 'red',
    bgColor: 'red'
  },
  'access-denied': {
    title: 'Access Denied',
    description: 'You don\'t have permission to access this page. Please contact an administrator if you believe this is an error.',
    reasons: [
      'Account lacks required permissions',
      'Session has expired',
      'This feature requires higher privileges'
    ],
    primaryButton: { text: 'Go Home', action: '/' },
    secondaryButton: { text: 'Contact Support', action: '/support' },
    redirectTo: '/',
    iconColor: 'orange',
    bgColor: 'orange'
  },
  'session-expired': {
    title: 'Session Expired',
    description: 'Your session has expired for security reasons. Please log in again to continue.',
    reasons: [
      'Inactive for an extended period',
      'Logged in from another device',
      'Recent password change'
    ],
    primaryButton: { text: 'Log In Again', action: '/login' },
    secondaryButton: { text: 'Go Home', action: '/' },
    redirectTo: '/login',
    iconColor: 'yellow',
    bgColor: 'yellow'
  },
  'network-error': {
    title: 'Connection Error',
    description: 'Unable to connect to the server. Please check your internet connection and try again.',
    reasons: [
      'Lost internet connection',
      'Server is under maintenance',
      'Firewall blocking connection'
    ],
    primaryButton: { text: 'Retry', action: 'reload' },
    secondaryButton: { text: 'Go Home', action: '/' },
    redirectTo: null,
    iconColor: 'blue',
    bgColor: 'blue'
  },
  'server-error': {
    title: 'Server Error',
    description: 'An unexpected error occurred. We are working to fix this issue.',
    reasons: [
      'Internal system error',
      'Server overload',
      'System maintenance in progress'
    ],
    primaryButton: { text: 'Retry', action: 'reload' },
    secondaryButton: { text: 'Report Issue', action: '/report-issue' },
    redirectTo: null,
    iconColor: 'red',
    bgColor: 'red'
  },
  'not-found': {
    title: 'Page Not Found',
    description: 'The page you are looking for doesn\'t exist or has been moved.',
    reasons: [
      'URL was typed incorrectly',
      'Page has been removed',
      'Link is outdated'
    ],
    primaryButton: { text: 'Go Home', action: '/' },
    secondaryButton: { text: 'Go Back', action: 'back' },
    redirectTo: null,
    iconColor: 'blue',
    bgColor: 'blue'
  },
  'payment-failed': {
    title: 'Payment Failed',
    description: 'Your payment could not be processed. Please check your payment information and try again.',
    reasons: [
      'Insufficient funds',
      'Card details are incorrect',
      'Payment method not supported'
    ],
    primaryButton: { text: 'Try Again', action: '/checkout' },
    secondaryButton: { text: 'Contact Support', action: '/support' },
    redirectTo: null,
    iconColor: 'red',
    bgColor: 'red'
  }
}

// Icon components
const ErrorIcons: Record<string, ReactNode> = {
  red: (
    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  ),
  orange: (
    <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
    </svg>
  ),
  yellow: (
    <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  blue: (
    <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
    </svg>
  ),
  green: (
    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

const ErrorPage: React.FC<ErrorPageProps> = ({ 
  errorType = 'login-failed', 
  customConfig 
}) => {
  const router = useRouter()
  const [countdown, setCountdown] = useState<number>(10)

  // Use custom config or predefined config
  const config: ErrorConfig = customConfig || ERROR_CONFIGS[errorType] || ERROR_CONFIGS['login-failed']

  // Auto redirect logic
  useEffect(() => {
    if (!config.redirectTo) return

    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          router.push(config.redirectTo!)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [router, config.redirectTo])

  const handleAction = (action: string): void => {
    if(!action) return;
    if (action === 'reload') {
      window.location.reload()
    } else if (action === 'back') {
      router.back()
    } else {
      router.push(action)
    }
  }

  const getBgGradient = (color: string): string => {
    const gradients: Record<string, string> = {
      red: 'bg-gradient-to-br from-red-50 to-red-100',
      orange: 'bg-gradient-to-br from-orange-50 to-orange-100',
      yellow: 'bg-gradient-to-br from-yellow-50 to-orange-100',
      blue: 'bg-gradient-to-br from-blue-50 to-blue-100',
      green: 'bg-gradient-to-br from-green-50 to-green-100'
    }
    return gradients[color] || gradients.red
  }

  const getColorClasses = (color: string) => {
    const classes: Record<string, any> = {
      red: {
        iconBg: 'bg-red-100',
        reasonsBg: 'bg-red-50 border-red-200',
        reasonsTitle: 'text-red-800',
        reasonsText: 'text-red-700',
        decorationBg: 'bg-red-100'
      },
      orange: {
        iconBg: 'bg-orange-100',
        reasonsBg: 'bg-orange-50 border-orange-200',
        reasonsTitle: 'text-orange-800',
        reasonsText: 'text-orange-700',
        decorationBg: 'bg-orange-100'
      },
      yellow: {
        iconBg: 'bg-yellow-100',
        reasonsBg: 'bg-yellow-50 border-yellow-200',
        reasonsTitle: 'text-yellow-800',
        reasonsText: 'text-yellow-700',
        decorationBg: 'bg-yellow-100'
      },
      blue: {
        iconBg: 'bg-blue-100',
        reasonsBg: 'bg-blue-50 border-blue-200',
        reasonsTitle: 'text-blue-800',
        reasonsText: 'text-blue-700',
        decorationBg: 'bg-blue-100'
      },
      green: {
        iconBg: 'bg-green-100',
        reasonsBg: 'bg-green-50 border-green-200',
        reasonsTitle: 'text-green-800',
        reasonsText: 'text-green-700',
        decorationBg: 'bg-green-100'
      }
    }
    return classes[color] || classes.red
  }

  const colorClasses = getColorClasses(config.bgColor)

  return (
    <div className={`min-h-screen ${getBgGradient(config.bgColor)} flex items-center justify-center px-4`}>
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Icon */}
        <div className={`mx-auto w-16 h-16 ${colorClasses.iconBg} rounded-full flex items-center justify-center mb-6`}>
          {ErrorIcons[config.iconColor]}
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {config.title}
        </h1>

        {/* Description */}
        <p className="text-gray-600 mb-6 leading-relaxed">
          {config.description}
        </p>

        {/* Error reasons */}
        {config.reasons && config.reasons.length > 0 && (
          <div className={`${colorClasses.reasonsBg} border rounded-lg p-4 mb-6 text-left`}>
            <h3 className={`font-semibold ${colorClasses.reasonsTitle} mb-2`}>
              Possible causes:
            </h3>
            <ul className={`${colorClasses.reasonsText} text-sm space-y-1`}>
              {config.reasons.map((reason: string, index: number) => (
                <li key={index}>• {reason}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => handleAction(config.primaryButton.action)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {config.primaryButton.text}
          </button>

          {config.secondaryButton && (
            <button
              onClick={() => handleAction(config.secondaryButton?.action ?? "")}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              {config.secondaryButton.text}
            </button>
          )}
        </div>

        {/* Auto redirect countdown */}
        {config.redirectTo && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Redirecting automatically in{' '}
              <span className="font-semibold text-blue-600">{countdown}s</span>
            </p>
          </div>
        )}
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 ${colorClasses.decorationBg} rounded-full opacity-20`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 ${colorClasses.decorationBg} rounded-full opacity-20`}></div>
      </div>
    </div>
  )
}

export default ErrorPage

// Export types for external use
export type { ErrorConfig, ButtonConfig, ErrorPageProps }
export { ERROR_CONFIGS }
