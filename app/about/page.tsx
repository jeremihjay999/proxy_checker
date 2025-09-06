import PageLayout from '@/components/PageLayout'

export default function AboutPage() {
  return (
    <PageLayout title="About Us">
      <div className="space-y-4">
        <p className="text-gray-600">
          At ProxyGo, we are dedicated to providing a comprehensive and reliable proxy checking service. Our mission is to help users verify the safety, anonymity, and effectiveness of their proxy connections.
        </p>
        <p className="text-gray-600">
          With the increasing need for online privacy and security, we understand the importance of using reliable proxies. Our advanced checking tools allow you to:
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
          <li>Verify your proxy's anonymity level</li>
          <li>Detect potential WebRTC and DNS leaks</li>
          <li>Check if your IP is blacklisted</li>
          <li>Assess the overall security of your proxy connection</li>
        </ul>
        <p className="text-gray-600">
          Whether you're a individual user concerned about privacy or a business ensuring secure connections, ProxyGo is here to provide you with accurate and detailed information about your proxy's performance.
        </p>
      </div>
    </PageLayout>
  )
}

