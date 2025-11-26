import Hero from "@/components/sections/Hero"
import Stats from "@/components/sections/Stats"
import ServicesPreview from "@/components/sections/ServicesPreview"
import AboutPreview from "@/components/sections/About"
import CTA from "@/components/sections/CTA"

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <ServicesPreview />
      <CTA />
    </>
  )
}
