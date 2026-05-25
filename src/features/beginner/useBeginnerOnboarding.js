import { createContext, useContext } from 'react'

export const BeginnerOnboardingContext = createContext(null)

export function useBeginnerOnboarding() {
  const context = useContext(BeginnerOnboardingContext)

  if (!context) {
    throw new Error('useBeginnerOnboarding must be used within BeginnerOnboardingProvider')
  }

  return context
}
