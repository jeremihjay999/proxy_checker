import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

export default function BuyProxy() {
  const proxyProviders = [
    { name: "iProyal", link: "https://iproyal.com/?r=505630" },
    { name: "Mars Proxies", link: "https://marsproxies.com/r/proxygo" },
    { name: "Thor Data", link: "https://dashboard.thordata.com/register?invitation_code=PBJXI3B3" },
    { name: "711 Proxy", link: "https://www.711proxy.com/signup?code=EC55DC" },
  ]

  const antiDetectBrowser = { name: "Undetectable.io", link: "https://undetectable.io/?r=VQjG6" }

  return (
    <div id="buy-proxy" className="bg-gradient-to-br from-gray-900 to-gray-800 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Buy Proxy</h2>
          <p className="mt-4 text-xl text-gray-300">Choose from our recommended proxy providers and enhance your online privacy.</p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {proxyProviders.map((provider, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg overflow-hidden shadow-xl rounded-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-white text-center">{provider.name}</h3>
                  <div className="mt-5 text-center">
                    <Link 
                      href={provider.link} 
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-[#FF4B2B] to-[#FF7F50] hover:opacity-90 transition-opacity"
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Get Started
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white">Anti-Detect Browser</h3>
            <p className="mt-4 text-lg text-gray-300">Enhance your privacy with our recommended anti-detect browser.</p>
          </div>
          <div className="mt-8 flex justify-center">
            <div className="bg-white/10 backdrop-blur-lg overflow-hidden shadow-xl rounded-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 max-w-sm">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-white text-center">{antiDetectBrowser.name}</h3>
                <div className="mt-5 text-center">
                  <Link 
                    href={antiDetectBrowser.link} 
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-[#FF4B2B] to-[#FF7F50] hover:opacity-90 transition-opacity"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Try Now
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

