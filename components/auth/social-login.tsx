import { signIn, signOut, useSession } from "next-auth/react"
import { ProviderIcons } from "./provider-icons"

type Provider = {
  id: string
  name: string
  icon: React.ReactNode
}

const providers: Provider[] = [
  { id: "google", name: "Google", icon: ProviderIcons.google },
]

export function SocialLogin() {
  const { status } = useSession()
  
  if (status === "loading") {
    return <div className="flex justify-center">Loading...</div>
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-center text-gray-700">Sign in with</h3>
      <div className="grid grid-cols-1 gap-3">
        {providers.map((provider) => (
          <button
            key={provider.id}
            onClick={() => signIn(provider.id)}
            className="flex items-center justify-center gap-3 h-12 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 font-medium text-gray-700 hover:shadow-md transform hover:scale-[1.02]"
          >
            <span className="text-lg">{provider.icon}</span>
            Continue with {provider.name}
          </button>
        ))}
      </div>
    </div>
  )
}

// Component for single provider button
export function ProviderButton({ 
  provider, 
  className = "" 
}: { 
  provider: string
  className?: string 
}) {
  const providerData = providers.find(p => p.id === provider)
  
  if (!providerData) return null

  return (
    <button
      onClick={() => signIn(provider)}
      className={`flex items-center gap-2 ${className}`}
    >
      {providerData.icon}
      {providerData.name}
    </button>
  )
}