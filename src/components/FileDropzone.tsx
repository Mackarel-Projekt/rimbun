import { IonButton, IonIcon } from '@ionic/react'
import { cloudUploadOutline, cameraOutline, folderOpenOutline } from 'ionicons/icons'
import { useRef } from 'react'
import type { AppFile } from '../services/types'

interface Props {
  onFileSelected: (file: AppFile) => void
  disabled?: boolean
}

const FileDropzone: React.FC<Props> = ({ onFileSelected, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    onFileSelected({
      blob: file,
      name: file.name,
      type: file.type,
    })
  }

  return (
    <div
      style={{
        border: '2px dashed var(--ion-color-medium)',
        borderRadius: 16,
        padding: 40,
        textAlign: 'center',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
      }}
      onClick={() => !disabled && fileInputRef.current?.click()}
    >
      <IonIcon icon={cloudUploadOutline} style={{ fontSize: 48, color: 'var(--ion-color-medium)' }} />
      <p>Tap to select a receipt image or PDF</p>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 16 }}>
        <IonButton fill="outline" disabled={disabled}>
          <IonIcon slot="start" icon={folderOpenOutline} />
          Gallery
        </IonButton>
        <IonButton fill="outline" disabled={disabled}>
          <IonIcon slot="start" icon={cameraOutline} />
          Camera
        </IonButton>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleFile(file)
        }}
      />
    </div>
  )
}

export default FileDropzone