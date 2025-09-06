import PageLayout from '@/components/PageLayout'
import { Mail, MapPin, Phone } from 'lucide-react'

export default function ContactPage() {
  return (
    <PageLayout title="Contact Us">
      <div className="space-y-6">
        <p className="text-gray-600">
          We're here to assist you with any questions about our proxy checking service. Feel free to reach out to us for support or inquiries.
        </p>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Mail className="h-5 w-5 text-blue-500" />
            <span className="text-gray-600">support@proxygo.site</span>
          </div>
          <div className="flex items-center space-x-3">
            <Phone className="h-5 w-5 text-blue-500" />
            <span className="text-gray-600">+254748069158</span>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-blue-500" />
            <span className="text-gray-600">10300-Nairobi, Kenya</span>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

