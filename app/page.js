// app/page.js — Homepage
import Hero         from '../components/Hero'
import Services     from '../components/Services'
import WhyUs        from '../components/WhyUs'
import Testimonials from '../components/Testimonials'
import SuburbGrid   from '../components/SuburbGrid'
import FaqAccordion from '../components/FaqAccordion'
import ContactForm  from '../components/ContactForm'
import PollenCanvas from '../components/PollenCanvas'
import ChapterDivider from '../components/ChapterDivider'

export default function HomePage() {
  return (
    <>
      <PollenCanvas />
      <Hero />
      <ChapterDivider />
      <Services />
      <ChapterDivider />
      <WhyUs />
      <ChapterDivider />
      <Testimonials />
      <SuburbGrid />
      <FaqAccordion />
      <ContactForm />
    </>
  )
}
