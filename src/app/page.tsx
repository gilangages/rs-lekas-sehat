import Accreditation from '@/components/sections/Accreditaion';
import Doctor from '@/components/sections/Doctor';
import Hero from '@/components/sections/Hero';
import HowToBooking from '@/components/sections/HowToBoking';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Navbar from '@/components/sections/Navbar';
import Service from '@/components/sections/Service';
import Stats from '@/components/sections/Stats';
import Testimoni from '@/components/sections/Testimoni';
import Faq from '@/components/sections/Faq';
import Footer from '@/components/sections/Footer';
import LoadingScreen from '@/components/ui/LoadingScreen';

export default function Home() {
  return (
    <div>
      <LoadingScreen />
      <Navbar />
      <Hero />
      <HowToBooking />
      <Doctor />
      <Service />
      <Stats />
      <Accreditation />
      <Testimoni />
      <Faq />
      <WhyChooseUs />
      <Footer />
    </div>
  )
}