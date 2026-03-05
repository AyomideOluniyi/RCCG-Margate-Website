import { redirect } from 'next/navigation'

// Sermons are handled via social media channels - redirect home
export default function SermonsPage() {
  redirect('/')
}
