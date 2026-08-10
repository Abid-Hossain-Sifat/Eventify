import { EventItem } from '@/lib/types'

export const categories = ["All", "Technology", "Music", "Business", "Design", "Wellness"]

export const heroSlides = [
  { eyebrow: "Discover what moves you", title: "Make memories that last a lifetime.", text: "Find inspiring events, meet your people, and turn an ordinary day into a story worth telling.", cta: "Explore events", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1800&q=85" },
  { eyebrow: "Ideas worth sharing", title: "Big conversations start here.", text: "Join curious minds and bold creators at experiences designed to spark your next great idea.", cta: "See what's on", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1800&q=85" },
  { eyebrow: "Your next chapter", title: "Go where the good energy is.", text: "From rooftop sessions to sold-out stages, your perfect night is only a few clicks away.", cta: "Find your vibe", image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1800&q=85" },
]

export const events: EventItem[] = [
  { id: "future-forward", title: "Future Forward Summit", category: "Technology", date: "Oct 18, 2026", time: "9:00 AM – 5:00 PM", location: "Austin Convention Center", price: 149, seats: 42, capacity: 500, organizer: "Future Labs", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85", description: "A full day of bold ideas, practical insights, and the people building what comes next. Meet founders, makers, and creative technologists shaping our shared future." },
  { id: "neon-nights", title: "Neon Nights Festival", category: "Music", date: "Nov 07, 2026", time: "6:30 PM – 11:30 PM", location: "The Grove, Los Angeles", price: 85, seats: 128, capacity: 1200, organizer: "Sound & City", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85", description: "An electric evening of live music, late-night food, and unforgettable moments under the city lights." },
  { id: "founders-table", title: "The Founders Table", category: "Business", date: "Sep 26, 2026", time: "7:00 PM – 10:00 PM", location: "The Hoxton, Chicago", price: 65, seats: 18, capacity: 80, organizer: "Good Company", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85", description: "An intimate dinner for ambitious builders to exchange hard-won lessons, honest stories, and meaningful introductions." },
  { id: "shape-the-day", title: "Shape the Day", category: "Wellness", date: "Oct 03, 2026", time: "8:00 AM – 12:00 PM", location: "Prospect Park, Brooklyn", price: 32, seats: 76, capacity: 150, organizer: "Open Air Club", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85", description: "A morning reset with movement, mindful sessions, and a community that believes feeling good is a team sport." },
  { id: "form-function", title: "Form & Function", category: "Design", date: "Nov 14, 2026", time: "10:00 AM – 4:00 PM", location: "The Broad, Los Angeles", price: 55, seats: 34, capacity: 200, organizer: "Design Assembly", image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1000&q=85", description: "A generous, curious look at how design helps us live better—from objects and spaces to systems and culture." },
  { id: "creative-camp", title: "Creative Campfire", category: "Design", date: "Dec 05, 2026", time: "4:00 PM – 9:00 PM", location: "The Camp, Costa Mesa", price: 40, seats: 61, capacity: 110, organizer: "Make Room", image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1000&q=85", description: "A warm, low-pressure evening for creative people to make things, share work, and leave with new collaborators." },
]

export const testimonials = [
  { quote: "Eventify makes finding something great feel effortless. I found my new favorite monthly event in under a minute.", name: "Maya Chen", role: "Product designer" },
  { quote: "The best events are the ones you almost didn't go to. Eventify gets me to those moments every time.", name: "Jordan Ellis", role: "Founder, Good Day" },
]

export const dashboardStats = [
  { label: "Total users", value: "12,482", change: "+12.5%" },
  { label: "Total events", value: "284", change: "+8.2%" },
  { label: "Bookings", value: "8,942", change: "+18.4%" },
  { label: "Revenue", value: "$284.6k", change: "+21.7%" },
]

export function getEvent(id: string) {
  return events.find((event) => event.id === id)
}
