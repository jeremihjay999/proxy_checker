'use client'

import { useState, useEffect } from 'react'
import { getPublicIP, getLocalIPs, checkDNSLeak, isIPBlacklisted, detectTLSFingerprint } from '../utils/proxyDetection'
import { AlertCircle, CheckCircle, XCircle, Globe, Wifi, Database, Shield, Activity } from 'lucide-react'
import { setCookie, getCookie } from '../utils/cookieUtils'

export default function ProxyDetector() {
  const [publicIP, setPublicIP] = useState<string>('')
  const [localIPs, setLocalIPs] = useState<string[]>([])
  const [dnsResolvers, setDNSResolvers] = useState<string[]>([])
  const [isBlacklisted, setIsBlacklisted] = useState<boolean | null>(null)
  const [tlsFingerprint, setTLSFingerprint] = useState<boolean | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [lastCheckedIP, setLastCheckedIP] = useState<string | undefined>(undefined)

  useEffect(() => {
    const lastIP = getCookie('lastCheckedIP')
    if (lastIP) {
      setLastCheckedIP(lastIP)
    }
    runChecks()
  }, [])

  async function runChecks() {
    try {
      setLoading(true)
      setError(null)

      const ip = await getPublicIP()
      setPublicIP(ip)
      setCookie('lastCheckedIP', ip)
      setLastCheckedIP(ip)

      getLocalIPs((ips) => {
        setLocalIPs(ips)
      })

      const resolvers = await checkDNSLeak()
      setDNSResolvers(resolvers)

      const blacklisted = await isIPBlacklisted(ip)
      setIsBlacklisted(blacklisted)

      const fingerprintDetected = detectTLSFingerprint()
      setTLSFingerprint(fingerprintDetected)

    } catch (err) {
      setError('An error occurred while running proxy checks.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:p-6">
            <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">Proxy Detector</h2>
            
            {lastCheckedIP && lastCheckedIP !== publicIP && (
              <div className="mb-4 p-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 rounded" role="alert">
                <p className="font-bold">Last checked IP: {lastCheckedIP}</p>
                <p>Your IP address has changed since the last check.</p>
              </div>
            )}

            {error && (
              <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded" role="alert">
                <div className="flex">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  <p>{error}</p>
                </div>
              </div>
            )}

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4 flex items-center">
                <Globe className="h-6 w-6 text-blue-500 mr-3" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Public IP</h3>
                  <p className="mt-1 text-sm text-gray-500">{publicIP}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-3">
                  <Wifi className="h-6 w-6 text-blue-500 mr-3" />
                  <h3 className="text-lg font-medium text-gray-900">WebRTC Leak Test</h3>
                </div>
                {localIPs.length > 0 ? (
                  <div>
                    <p className="text-sm text-gray-500 mb-2">Local IPs detected:</p>
                    <ul className="list-disc list-inside text-sm text-gray-500">
                      {localIPs.map((ip, index) => (
                        <li key={index}>{ip}</li>
                      ))}
                    </ul>
                    {!localIPs.includes(publicIP) && (
                      <p className="mt-2 text-sm text-yellow-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        WebRTC leak detected: Local IP differs from Public IP.
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No local IPs detected.</p>
                )}
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-3">
                  <Database className="h-6 w-6 text-blue-500 mr-3" />
                  <h3 className="text-lg font-medium text-gray-900">DNS Leak Test</h3>
                </div>
                {dnsResolvers.length > 0 ? (
                  <div>
                    <p className="text-sm text-gray-500 mb-2">DNS Resolvers:</p>
                    <ul className="list-disc list-inside text-sm text-gray-500">
                      {dnsResolvers.map((resolver, index) => (
                        <li key={index}>{resolver}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No DNS resolvers detected.</p>
                )}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 flex items-center">
                <Shield className="h-6 w-6 text-blue-500 mr-3" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Blacklist Check</h3>
                  {isBlacklisted !== null && (
                    <p className={`mt-1 text-sm ${isBlacklisted ? 'text-red-600' : 'text-green-600'} flex items-center`}>
                      {isBlacklisted ? (
                        <>
                          <XCircle className="h-4 w-4 mr-1" />
                          IP is blacklisted.
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-1" />
                          IP is not blacklisted.
                        </>
                      )}
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 flex items-center">
                <Activity className="h-6 w-6 text-blue-500 mr-3" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">TLS Fingerprinting</h3>
                  {tlsFingerprint !== null && (
                    <p className={`mt-1 text-sm ${tlsFingerprint ? 'text-yellow-600' : 'text-green-600'} flex items-center`}>
                      {tlsFingerprint ? (
                        <>
                          <AlertCircle className="h-4 w-4 mr-1" />
                          Proxy detected.
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-1" />
                          No proxy detected.
                        </>
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

