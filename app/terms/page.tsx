import PageLayout from '@/components/PageLayout'

export default function TermsPage() {
  return (
    <PageLayout title="Terms & Conditions">
      <div className="space-y-6">
        <p className="text-gray-600">
          By using the ProxyGo website and our proxy checking service, you agree to comply with and be bound by the following terms and conditions of use.
        </p>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Use of Service</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
            <li>You may use our proxy checking service for personal or business purposes to verify the status and performance of your proxies.</li>
            <li>You agree not to use our service for any illegal activities or in any manner that could damage, disable, or impair our service.</li>
            <li>You are responsible for maintaining the confidentiality of any login information associated with your use of our service.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Limitation of Liability</h2>
          <p className="text-gray-600">
            While we strive to provide accurate and up-to-date information about proxy status, we cannot guarantee the absolute accuracy or reliability of our results. You use our service at your own risk, and we shall not be liable for any damages or losses resulting from the use of our proxy checking tools.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Modifications to Service</h2>
          <p className="text-gray-600">
            We reserve the right to modify or discontinue our proxy checking service at any time without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance of the service.
          </p>
        </div>
        <p className="text-gray-600">
          By using ProxyGo, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions.
        </p>
      </div>
    </PageLayout>
  )
}

