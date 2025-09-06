'use client'

import { useState, useEffect } from 'react'
import { getPublicIP, getLocalIPs, checkDNSLeak, isIPBlacklisted, detectTLSFingerprint } from '../utils/proxyDetection'
import { CheckCircle, XCircle, AlertTriangle, Shield } from 'lucide-react'
import BlacklistCheck from './BlacklistCheck'

export default function Hero() {
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState({
    ipAddress: '',
    location: '',
    isp: '',
    publicIpCheck: '',
    webRtcLeakTest: '',
    dnsLeakTest: '',
    tlsFingerprinting: ''
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [proxyScore, setProxyScore] = useState<number>(0)

  useEffect(() => {
    async function runProxyCheck() {
      setIsLoading(true)
      setError(null)
      try {
        const publicIP = await getPublicIP()
        
        getLocalIPs(async (localIPs) => {
          const dnsResolvers = await checkDNSLeak()
          const isBlacklisted = await isIPBlacklisted(publicIP)
          const tlsFingerprintDetected = detectTLSFingerprint()

          // Simulate other checks (replace with actual implementations)
          const location = 'Simulated Location'
          const isp = 'Simulated ISP'
          const publicIpCheck = localIPs.includes(publicIP) ? 'Proxy is not anonymous' : 'Proxy is anonymous'
          const webRtcLeakTest = localIPs.length > 1 ? 'Potential WebRTC leak detected' : 'No WebRTC leak detected'
          const dnsLeakTest = dnsResolvers.length > 1 ? 'Potential DNS leak detected' : 'No DNS leak detected'

          setResults({
            ipAddress: publicIP,
            location,
            isp,
            publicIpCheck,
            webRtcLeakTest,
            dnsLeakTest,
            tlsFingerprinting: tlsFingerprintDetected ? 'Anomalies detected' : 'No anomalies detected'
          })

          const score = calculateProxyScore(publicIpCheck === 'Proxy is anonymous', !isBlacklisted, !tlsFingerprintDetected)
          setProxyScore(score)

          setShowResults(true)
          setIsLoading(false)
        })
      } catch (error) {
        console.error('Error testing proxy:', error)
        setError('Error testing proxy. Please try again.')
        setIsLoading(false)
      }
    }

    runProxyCheck()
  }, [])

  const calculateProxyScore = (isAnonymous: boolean, notBlacklisted: boolean, noTlsFingerprint: boolean) => {
    let score = 0
    if (isAnonymous) score += 40
    if (notBlacklisted) score += 30
    if (noTlsFingerprint) score += 30
    return score
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="px-6 py-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Proxy Detection Results</h2>

            {isLoading && (
              <div className="text-center">
                <p className="text-xl font-semibold">Checking your proxy...</p>
                {/* Add a loading spinner or animation here if desired */}
              </div>
            )}

            {error && (
              <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-400 text-red-700">
                <div className="flex">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                  <p className="ml-3">{error}</p>
                </div>
              </div>
            )}

            {showResults && (
              <div className="mt-8 space-y-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">IP Address Details:</h3>
                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">IP Address</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{results.ipAddress}</dd>
                </div>
                <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">Location</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{results.location}</dd>
                </div>
                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">ISP</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{results.isp}</dd>
                </div>

                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Additional Details:</h3>
                <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">Public IP Check</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 flex items-center">
                    {results.publicIpCheck === 'Proxy is anonymous' ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 mr-2" />
                    )}
                    {results.publicIpCheck}
                  </dd>
                </div>
                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">WebRTC Leak Test</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 flex items-center">
                    {results.webRtcLeakTest === 'No WebRTC leak detected' ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 mr-2" />
                    )}
                    {results.webRtcLeakTest}
                  </dd>
                </div>
                <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">DNS Leak Test</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 flex items-center">
                    {results.dnsLeakTest === 'No DNS leak detected' ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 mr-2" />
                    )}
                    {results.dnsLeakTest}
                  </dd>
                </div>
                <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">TLS Fingerprinting</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 flex items-center">
                    {results.tlsFingerprinting === 'No anomalies detected' ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 mr-2" />
                    )}
                    {results.tlsFingerprinting}
                  </dd>
                </div>

                <BlacklistCheck ip={results.ipAddress} />

                <div className="mt-8 p-6 bg-white rounded-lg shadow-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">Proxy Anonymity Score</h3>
                    <div className="flex items-center">
                      <Shield className="h-6 w-6 text-orange-500 mr-2" />
                      <span className="text-2xl font-bold">{proxyScore}/100</span>
                    </div>
                  </div>
                  <p className="mt-2 text-gray-600">
                    {proxyScore >= 80 ? 'This proxy provides excellent anonymity' :
                      proxyScore >= 60 ? 'This proxy provides good anonymity' :
                        proxyScore >= 40 ? 'This proxy provides moderate anonymity' :
                          'This proxy provides poor anonymity'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

