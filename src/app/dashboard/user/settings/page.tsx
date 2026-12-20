import type { Metadata } from 'next'
import { ProfileSettingsPanel } from '@/components/dashboard/ProfileSettingsPanel'

export const metadata: Metadata = {
  title: 'Profile Settings',
}

export default function UserSettingsPage() {
  return (
    <ProfileSettingsPanel
      eyebrow="Attendee Account"
      heading="Profile Settings"
      subheading="Update your display name, contact email, and profile avatar."
      cardTitle="Personal Details"
      roleBadge="Verified Attendee"
    />
  )
}
