import { NextResponse } from 'next/server'
import axios from 'axios'

const ABUSEIPDB_API_KEY = process.env.ABUSEIPDB_API_KEY

if (!ABUSEIPDB_API_KEY) {
  console.error('ABUSEIPDB_API_KEY is not set in the environment variables')
}

export async function POST(request: Request) {
  const { ip } = await request.json()

  if (!ip) {
    return NextResponse.json({ error: 'IP address is required' }, { status: 400 })
  }

  try {
    const response = await axios.get('https://api.abuseipdb.com/api/v2/check', {
      params: {
        ipAddress: ip,
        maxAgeInDays: 90
      },
      headers: {
        'Key': ABUSEIPDB_API_KEY,
        'Accept': 'application/json'
      }
    })

    const { data } = response.data
    const isBlacklisted = data.abuseConfidenceScore > 25 // Threshold set to 25%

    return NextResponse.json({
      isBlacklisted,
      abuseConfidenceScore: data.abuseConfidenceScore,
      totalReports: data.totalReports
    })
  } catch (error) {
    console.error('Error checking AbuseIPDB:', error)
    return NextResponse.json({ error: 'Error checking blacklist' }, { status: 500 })
  }
}

