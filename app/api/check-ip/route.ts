import { NextResponse } from 'next/server'
import axios from 'axios'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const ipAddress = searchParams.get('ipAddress')

  if (!ipAddress) {
    return NextResponse.json({ error: 'IP address is required' }, { status: 400 })
  }

  try {
    const abuseIpdbKey = process.env.ABUSEIPDB_API_KEY
    if (!abuseIpdbKey) {
      throw new Error('AbuseIPDB API key is not set')
    }

    const response = await axios.get(`https://api.abuseipdb.com/api/v2/check`, {
      params: { ipAddress },
      headers: { 
        'Key': abuseIpdbKey,
        'Accept': 'application/json'
      }
    })

    console.log('AbuseIPDB API response:', response.data)

    return NextResponse.json(response.data)
  } catch (error) {
    console.error('Error checking IP:', error)
    if (axios.isAxiosError(error)) {
      return NextResponse.json({ 
        error: 'Error checking IP', 
        details: error.response?.data || error.message 
      }, { status: error.response?.status || 500 })
    }
    return NextResponse.json({ error: 'Error checking IP' }, { status: 500 })
  }
}

