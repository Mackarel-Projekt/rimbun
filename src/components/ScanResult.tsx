import { IonButton, IonCard, IonCardContent, IonIcon, IonImg, IonText } from '@ionic/react'
import { copyOutline } from 'ionicons/icons'
import { useState } from 'react'
import type { ScanResult as ScanResultType } from '../services/types'

interface Props {
  result: ScanResultType
}

const FIELD_LABELS: Record<string, string> = {
  merchant: 'Merchant',
  merchantLocation: 'Location',
  datetime: 'Date/Time',
  total: 'Total',
  currency: 'Currency',
  paymentMethod: 'Payment Method',
  paymentApp: 'Payment App',
  transactionId: 'Transaction ID',
  merchantPan: 'Merchant PAN',
  notes: 'Notes',
}

const FIELDS: (keyof ScanResultType['parsed'])[] = [
  'merchant',
  'merchantLocation',
  'datetime',
  'total',
  'currency',
  'paymentMethod',
  'paymentApp',
  'transactionId',
  'merchantPan',
  'notes',
]

const ScanResult: React.FC<Props> = ({ result }) => {
  const { previewUrl, rawText, parsed } = result
  const [rawCopied, setRawCopied] = useState(false)
  const [parsedCopied, setParsedCopied] = useState(false)

  const copyParsed = () => {
    const parts: string[] = []
    for (const field of FIELDS) {
      const val = parsed[field]
      if (val) {
        const label = FIELD_LABELS[field] || field
        parts.push(`${label}: ${val}`)
      }
    }
    navigator.clipboard.writeText(parts.join('\n'))
    setParsedCopied(true)
    setTimeout(() => setParsedCopied(false), 1500)
  }

  const copyRaw = () => {
    navigator.clipboard.writeText(rawText || '')
    setRawCopied(true)
    setTimeout(() => setRawCopied(false), 1500)
  }

  return (
    <>
      <IonCard>
        <IonImg src={previewUrl} alt="Receipt" style={{ maxHeight: 300, objectFit: 'contain' }} />
      </IonCard>

      <IonCard>
        <IonCardContent>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <IonText><strong>Parsed Data</strong></IonText>
            <IonButton fill="clear" size="small" onClick={copyParsed}>
              <IonIcon slot="start" icon={copyOutline} />
              {parsedCopied ? 'Copied!' : 'Copy'}
            </IonButton>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 8 }}>
            <tbody>
              {FIELDS.map((field) => {
                const val = parsed[field]
                if (!val) return null
                const label = FIELD_LABELS[field] || field
                const display = field === 'total'
                  ? `${parsed.currency} ${parsed.total.toLocaleString()}`
                  : String(val)
                return <Row key={field} label={label} value={display} />
              })}
            </tbody>
          </table>
        </IonCardContent>
      </IonCard>

      <IonCard>
        <IonCardContent>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <IonText color="medium">
              <p style={{ fontWeight: 600, marginBottom: 8 }}>Raw OCR Text</p>
            </IonText>
            <IonButton fill="clear" size="small" onClick={copyRaw}>
              <IonIcon slot="start" icon={copyOutline} />
              {rawCopied ? 'Copied!' : 'Copy'}
            </IonButton>
          </div>
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              fontSize: 12,
              color: 'var(--ion-color-step-600)',
              background: 'var(--ion-color-step-50)',
              padding: 12,
              borderRadius: 8,
              maxHeight: 200,
              overflowY: 'auto',
            }}
          >
            {rawText || 'No text extracted'}
          </pre>
        </IonCardContent>
      </IonCard>
    </>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <tr>
      <td style={{ padding: '6px 12px', fontWeight: 600, width: 120 }}>{label}</td>
      <td style={{ padding: '6px 12px' }}>{value || '—'}</td>
    </tr>
  )
}

export default ScanResult