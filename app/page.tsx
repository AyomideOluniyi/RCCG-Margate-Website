import { Hero } from '@/components/home/Hero'
import { ServiceTimes } from '@/components/home/ServiceTimes'
import { AboutSnippet } from '@/components/home/AboutSnippet'
import { LatestSermonSnippet } from '@/components/home/LatestSermon'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceTimes />
      <AboutSnippet />
      <LatestSermonSnippet />
    </>
  )
}
