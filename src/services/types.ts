export interface ParsedReceipt {
  merchant: string
  merchantLocation: string
  datetime: string
  total: number
  currency: string
  paymentMethod: string
  paymentApp: string
  transactionId: string
  merchantPan: string
  notes: string
}

export interface ScanResult {
  previewUrl: string
  rawText: string
  parsed: ParsedReceipt
}

export interface AppFile {
  blob: Blob
  name: string
  type: string
}