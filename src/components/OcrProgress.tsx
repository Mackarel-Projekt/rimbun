import { IonSpinner, IonText } from '@ionic/react'

interface Props {
  status: string
}

const OcrProgress: React.FC<Props> = ({ status }) => {
  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <IonSpinner name="circles" style={{ width: 48, height: 48 }} />
      <IonText color="medium">
        <p style={{ marginTop: 16 }}>{status}</p>
      </IonText>
    </div>
  )
}

export default OcrProgress