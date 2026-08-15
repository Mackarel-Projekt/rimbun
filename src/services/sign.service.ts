const encoder = new TextEncoder()

export async function createSignature(
  method: string,
  path: string,
  body: string,
  timestamp: number,
): Promise<string> {
  const secret = import.meta.env.VITE_HMAC_SECRET
  if (!secret) {
    throw new Error('VITE_HMAC_SECRET is not set')
  }

  const payload = `${method}${path}${body}${timestamp}`
  const keyData = encoder.encode(secret)
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )

  const mac = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(payload))
  return Array.from(new Uint8Array(mac))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}