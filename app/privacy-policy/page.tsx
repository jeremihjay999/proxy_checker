import PageLayout from '@/components/PageLayout'

export default function PrivacyPolicyPage() {
  return (
    <PageLayout title="Privacy Policy">
      <div className="space-y-6">
        <p className="text-gray-600">
          At ProxyGo, we are committed to protecting your privacy. This policy outlines how we handle information when you use our proxy checking service.
        </p>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Information We Collect</h2>
          <p className="text-gray-600">
            When you use our proxy checking service, we may collect:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
            <li>IP addresses you submit for checking</li>
            <li>Results of proxy checks</li>
            <li>Usage data such as the frequency of checks</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">How We Use Your Information</h2>
          <p className="text-gray-600">
            We use the collected information to:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
            <li>Provide and improve our proxy checking service</li>
            <li>Analyze usage patterns to enhance user experience</li>
            <li>Detect and prevent fraudulent or abusive use of our service</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Data Protection</h2>
          <p className="text-gray-600">
            We implement various security measures to protect your information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
          </p>
        </div>
        <p className="text-gray-600">
          By using ProxyGo, you consent to the collection and use of information as described in this privacy policy.
        </p>
      </div>
    </PageLayout>
  )
}

