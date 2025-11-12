import Header from '@/components/Header'
import Marquee from '@/components/Marquee'
import Hero from '@/components/Hero'
import Trusted from '@/components/Trusted'
import Courses from '@/components/Courses'
import Faculty from '@/components/Faculty'
import Testimonials from '@/components/Testimonials'
import Demo from '@/components/Demo'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <Marquee />
      <Hero />
      <Trusted />
      <Courses />
      <Faculty />
      <Testimonials />
      <Demo />
      <Footer />
    </>
  )
}
