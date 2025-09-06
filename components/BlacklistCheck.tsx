import { useState, useEffect } from 'react'
import { AlertTriangle, CheckCircle } from 'lucide-react'
import { isIPBlacklisted } from '../utils/proxyDetection'

interface BlacklistCheckProps {
  ip: string;
}

export default function BlacklistCheck({ ip }: BlacklistCheckProps) {
  const [isBlacklisted, setIsBlacklisted] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function checkBlacklist() {
      setIsLoading(true)
      try {
        const blacklisted = await isIPBlacklisted(ip)
        setIsBlacklisted(blacklisted)
      } catch (error) {
        console.error('Error checking blacklist:', error)
        setIsBlacklisted(null)
      } finally {
        setIsLoading(false)
      }
    }

    checkBlacklist()
  }, [ip])

  if (isLoading) {
    return <div>Checking blacklist...</div>
  }

  if (isBlacklisted === null) {
    return <div>Unable to check blacklist</div>
  }

  return (
    <div className={`mt-4 p-4 ${isBlacklisted ? 'bg-red-50' : 'bg-green-50'} rounded-md`}>
      <div className="flex">
        {isBlacklisted ? (
          <AlertTriangle className="h-5 w-5 text-red-400" />
        ) : (
          <CheckCircle className="h-5 w-5 text-green-400" />
        )}
        <div className="ml-3">
          <p className={`${isBlacklisted ? 'text-red-700' : 'text-green-700'}`}>
            {isBlacklisted
              ? 'This IP is potentially blacklisted.'
              : 'This IP is not blacklisted.'}
          </p>
        </div>
      </div>
    </div>
  )
}

