import Header from '@/components/Header'
import ProxyDetector from '@/components/ProxyDetector'
import BuyProxy from '@/components/BuyProxy'
import Services from '@/components/Services'
import About from '@/components/About'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <ProxyDetector />
        </div>
        <BuyProxy />
        <Services />
        <About />
      </main>
      <Footer />
    </div>
  )
}

