import PageLayout from '@/components/PageLayout'

export default function DisclaimerPage() {
  return (
    <PageLayout title="Disclaimer">
      <div className="space-y-4">
        <p className="text-gray-600">
          The proxy checking service provided by ProxyGo is for informational purposes only. While we strive to provide accurate and up-to-date information about proxy status and performance, we cannot guarantee the absolute accuracy, completeness, or reliability of our results.
        </p>
        <p className="text-gray-600">
          Our service is designed to assist users in verifying proxy connections, but it should not be considered as a definitive or sole means of assessing proxy security or anonymity. The results provided by our tools may vary depending on various factors, including but not limited to:
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
          <li>Changes in proxy server configurations</li>
          <li>Network conditions and fluctuations</li>
          <li>Updates to detection methods used by websites and services</li>
        </ul>
        <p className="text-gray-600">
          Users are advised to use our proxy checking service as part of a comprehensive approach to assessing and maintaining their online privacy and security. ProxyGo shall not be held liable for any damages or losses resulting from the use of or reliance on the information provided by our service.
        </p>
        <p className="text-gray-600">
          By using ProxyGo, you acknowledge and accept this disclaimer.
        </p>
      </div>
    </PageLayout>
  )
}

