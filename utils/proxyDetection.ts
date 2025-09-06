export async function getPublicIP(): Promise<string> {
  const response = await fetch('https://api64.ipify.org?format=json');
  const data = await response.json();
  return data.ip;
}

export function getLocalIPs(callback: (ipList: string[]) => void): void {
  const ipList: string[] = [];
  const pc = new RTCPeerConnection();

  pc.createDataChannel('');
  pc.createOffer()
    .then((offer) => pc.setLocalDescription(offer))
    .catch(console.error);

  pc.onicecandidate = (event) => {
    if (!event || !event.candidate) return;
    const ipMatch = /([0-9]{1,3}(\.[0-9]{1,3}){3})/.exec(event.candidate.candidate);
    if (ipMatch) {
      const ip = ipMatch[1];
      if (!ipList.includes(ip)) ipList.push(ip);
    }
    if (event.candidate.candidate === '') {
      callback(ipList);
    }
  };
}

export async function checkDNSLeak(): Promise<string[]> {
  try {
    const response = await fetch('https://cloudflare-dns.com/dns-query?name=example.com', {
      headers: { 'Accept': 'application/dns-json' },
    });
    const data = await response.json();
    return data.Answer.map((answer: any) => answer.data);
  } catch (error) {
    console.error('Error checking DNS leak:', error);
    return [];
  }
}

export async function isIPBlacklisted(ip: string): Promise<boolean> {
  try {
    const response = await fetch('/proxies.json');
    if (!response.ok) {
      throw new Error('Failed to fetch proxy list');
    }
    const data = await response.json();
    if (!data || !Array.isArray(data.proxies)) {
      throw new Error('Invalid proxy list format');
    }
    return data.proxies.includes(ip);
  } catch (error) {
    console.error('Error checking blacklist:', error);
    return false;
  }
}

export function detectTLSFingerprint(): boolean {
  const userAgent = navigator.userAgent;
  if (userAgent.includes('HeadlessChrome')) {
    return true;
  }
  // Add more sophisticated checks here if needed
  return false;
}

