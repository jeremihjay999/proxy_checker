'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function CTAArea() {
  const [deviceType, setDeviceType] = useState('Detecting...')
  const [ipAddress, setIpAddress] = useState('Fetching...')
  const [deviceLocation, setDeviceLocation] = useState('Fetching...')

  useEffect(() => {
    // Implement device detection logic here
    setDeviceType('Desktop') // Example value

    // Fetch IP address and location
    fetch('https://api.ipify.org?format=json')
      .then(response => response.json())
      .then(data => {
        setIpAddress(data.ip)
        // Fetch location based on IP
        return fetch(`https://ipapi.co/${data.ip}/json/`)
      })
      .then(response => response.json())
      .then(data => {
        setDeviceLocation(`${data.city}, ${data.region}, ${data.country_name}`)
      })
      .catch(error => {
        console.error('Error fetching IP or location:', error)
      })
  }, [])

  return (
    <div className="cta-area">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-12">
            <div className="get-start-box">
              <div className="col-lg-8">
                <div className="section-heading">
                  <h5 className="section__meta text-white" id="deviceType">Type of Device: {deviceType}</h5>
                  <h2 className="section__title" id="ipAddress">Your IP Address: {ipAddress}</h2>
                  <p className="section__sub" id="deviceLocation">Location of Device: {deviceLocation}</p>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="button-shared text-end">
                  <Link href="#" className="btn cta-btn">
                    Buy Proxy <span className="la la-caret-right"></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

