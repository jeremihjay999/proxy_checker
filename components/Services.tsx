import { Shield, Globe, Zap, Lock } from 'lucide-react'

export default function Services() {
  const services = [
    {
      title: "Proxy Testing",
      description: "Verify the safety and anonymity of your proxies with our advanced testing methods.",
      icon: Shield,
    },
    {
      title: "Global Coverage",
      description: "Access to a wide range of proxy servers located across the globe for optimal performance.",
      icon: Globe,
    },
    {
      title: "High-Speed Connections",
      description: "Experience lightning-fast browsing with our high-performance proxy servers.",
      icon: Zap,
    },
    {
      title: "Enhanced Privacy",
      description: "Protect your online identity and sensitive data with our secure proxy solutions.",
      icon: Lock,
    },
  ]

  return (
    <div className="bg-gray-100 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Services</h2>
          <p className="mt-4 text-xl text-gray-600">Discover our comprehensive proxy testing services designed to ensure your online security.</p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div key={index} className="bg-white overflow-hidden shadow-lg rounded-lg hover:shadow-2xl transition-shadow duration-300">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mx-auto">
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg leading-6 font-medium text-gray-900 text-center">{service.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 text-center">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

