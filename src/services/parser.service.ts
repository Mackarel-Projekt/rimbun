import type { ParsedReceipt } from './types'
import { createSignature } from './sign.service'

const API_BASE = 'http://localhost:8787'

export async function parseReceipt(rawText: string): Promise<ParsedReceipt> {
  const body = JSON.stringify({ rawText })
  const timestamp = Date.now()
  const signature = await createSignature('POST', '/api/parse', body, timestamp)

  const res = await fetch(`${API_BASE}/api/parse`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Signature': signature,
      'X-Timestamp': String(timestamp),
    },
    body,
  })

  if (!res.ok) {
    throw new Error(`Parse API error: ${res.status}`)
  }

  const data = await res.json()

  return {
    merchant: data.merchant || '',
    merchantLocation: data.merchantLocation || '',
    datetime: data.datetime || '',
    total: data.total ?? 0,
    currency: data.currency || 'IDR',
    paymentMethod: data.paymentMethod || '',
    paymentApp: data.paymentApp || '',
    transactionId: data.transactionId || '',
    merchantPan: data.merchantPan || '',
    notes: data.notes || '',
  }
}