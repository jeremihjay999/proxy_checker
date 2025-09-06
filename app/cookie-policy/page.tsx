import PageLayout from '@/components/PageLayout'

export default function CookiePolicyPage() {
  return (
    <PageLayout title="Cookie Policy">
      <div className="space-y-6">
        <p className="text-gray-600">
          ProxyGo uses cookies to enhance your experience on our website and improve our proxy checking service. This policy explains how we use cookies and your choices regarding their use.
        </p>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">What are cookies?</h2>
          <p className="text-gray-600">
            Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences and improve your browsing experience.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">How we use cookies</h2>
          <p className="text-gray-600">
            We use cookies for the following purposes:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
            <li>To remember your last checked IP address</li>
            <li>To improve the performance and reliability of our service</li>
            <li>To analyze how our proxy checking service is used</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Types of cookies we use</h2>
          <p className="text-gray-600">
            We use the following types of cookies:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
            <li>Functional cookies: These cookies allow our website to remember choices you make and provide enhanced features.</li>
            <li>Analytics cookies: These cookies help us understand how visitors interact with our website, allowing us to improve our service.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your choices regarding cookies</h2>
          <p className="text-gray-600">
            Most web browsers allow you to control cookies through their settings. However, please note that disabling cookies may limit your ability to use certain features of our proxy checking service.
          </p>
        </div>
        <p className="text-gray-600">
          By continuing to use ProxyGo, you consent to our use of cookies as described in this policy. If you have any questions about our use of cookies, please contact us.
        </p>
      </div>
    </PageLayout>
  )
}

