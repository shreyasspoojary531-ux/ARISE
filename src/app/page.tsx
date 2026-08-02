import dynamic from 'next/dynamic'
import { Navbar } from '@/components/landing/Navbar'
import { HeroSection } from '@/components/landing/HeroSection'
import { Footer } from '@/components/landing/Footer'

const CoreSystemsSection = dynamic(
  () => import('@/components/landing/CoreSystemsSection').then((m) => m.CoreSystemsSection)
)
const OpenSourceSection = dynamic(
  () => import('@/components/landing/OpenSourceSection').then((m) => m.OpenSourceSection)
)

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <CoreSystemsSection />
      <OpenSourceSection />
      <Footer />
    </main>
  )
}
