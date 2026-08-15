import { useState, useEffect, useCallback } from 'react'
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonToast,
} from '@ionic/react'
import { homeOutline } from 'ionicons/icons'
import { useHistory } from 'react-router-dom'
import FileDropzone from '../components/FileDropzone'
import OcrProgress from '../components/OcrProgress'
import ScanResult from '../components/ScanResult'
import { fileToImageData, fileFromUri } from '../services/file.service'
import { runOcr } from '../services/ocr.service'
import { parseReceipt } from '../services/parser.service'
import { listenForShares } from '../services/share.service'
import type { AppFile, ScanResult as ScanResultType } from '../services/types'

type Stage = 'idle' | 'loading' | 'done' | 'error'

const NewScan: React.FC = () => {
  const history = useHistory()
  const [stage, setStage] = useState<Stage>('idle')
  const [statusText, setStatusText] = useState('')
  const [result, setResult] = useState<ScanResultType | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const cleanup = listenForShares(async (sharedFile) => {
      try {
        const file = await fileFromUri(sharedFile.uri, sharedFile.name, sharedFile.mimeType)
        processFile(file)
      } catch (e: any) {
        setError(e?.message || 'Failed to read shared file')
      }
    })
    return () => {
      cleanup.then((fn) => fn())
    }
  }, [])

  const processFile = useCallback(async (file: AppFile) => {
    setStage('loading')
    setResult(null)
    setError('')

    try {
      setStatusText('Processing file...')
      const { imageData, previewUrl } = await fileToImageData(file)

      setStatusText('Running OCR...')
      const rawText = await runOcr(imageData)

      setStatusText('Parsing receipt...')
      const parsed = await parseReceipt(rawText)

      setResult({ previewUrl, rawText, parsed })
      setStage('done')
    } catch (e: any) {
      setError(e?.message || 'Failed to process receipt')
      setStage('error')
    }
  }, [])

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>New Scan</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => history.push('/dashboard')}>
              <IonIcon icon={homeOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {stage === 'idle' && (
          <FileDropzone onFileSelected={processFile} />
        )}

        {stage === 'loading' && (
          <OcrProgress status={statusText} />
        )}

        {stage === 'done' && result && (
          <>
            <ScanResult result={result} />
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <IonButton expand="block" fill="outline" onClick={() => {
                setStage('idle')
                setResult(null)
              }}>
                Scan Another
              </IonButton>
            </div>
          </>
        )}

        {stage === 'error' && (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <p style={{ color: 'var(--ion-color-danger)' }}>{error}</p>
            <IonButton onClick={() => setStage('idle')}>Try Again</IonButton>
          </div>
        )}
      </IonContent>

      <IonToast
        isOpen={!!error}
        message={error}
        duration={3000}
        color="danger"
        onDidDismiss={() => setError('')}
      />
    </IonPage>
  )
}

export default NewScan