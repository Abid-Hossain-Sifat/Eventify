import type { Metadata } from 'next'
import RegisterClient from '@/components/auth/RegisterClient'

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Sign up for Eventify as an attendee or event organizer in Dhaka.',
}

export default function RegisterPage() {
  return <RegisterClient />
}
