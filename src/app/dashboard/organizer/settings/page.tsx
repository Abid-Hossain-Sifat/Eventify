import type { Metadata } from 'next'
import { ProfileSettingsPanel } from '@/components/dashboard/ProfileSettingsPanel'

export const metadata: Metadata = {
  title: 'Organizer Settings',
}

export default function OrganizerSettingsPage() {
  return (
    <ProfileSettingsPanel
      eyebrow="Brand Identity"
      heading="Organizer Settings"
      subheading="Update your organizer display name, contact email, and profile avatar."
      cardTitle="Organizer Details"
      roleBadge="Verified Organizer"
    />
  )
}
