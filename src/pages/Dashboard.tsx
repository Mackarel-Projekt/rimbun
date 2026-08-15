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
  IonCard,
  IonCardContent,
} from '@ionic/react'
import { scanOutline } from 'ionicons/icons'
import { useHistory } from 'react-router-dom'

const Dashboard: React.FC = () => {
  const history = useHistory()

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Receipt Tracker</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '80%',
            textAlign: 'center',
            gap: 24,
          }}
        >
          <IonIcon icon={scanOutline} style={{ fontSize: 80, color: 'var(--ion-color-primary)' }} />

          <h2>Scan a Receipt</h2>
          <p style={{ color: 'var(--ion-color-medium)', maxWidth: 300 }}>
            Upload an image or PDF, or share a receipt from your banking app
          </p>

          <IonButton size="large" onClick={() => history.push('/scan')}>
            <IonIcon slot="start" icon={scanOutline} />
            Scan Receipt
          </IonButton>

          <IonCard style={{ width: '100%', maxWidth: 400, marginTop: 16 }}>
            <IonCardContent style={{ fontSize: 14, color: 'var(--ion-color-step-600)' }}>
              <p><strong>How it works:</strong></p>
              <ol style={{ textAlign: 'left', paddingLeft: 20 }}>
                <li>Take a screenshot of your QRIS receipt</li>
                <li>Share it to this app from your banking app</li>
                <li>Or upload the receipt image/PDF directly</li>
                <li>The app extracts merchant, total, and date</li>
              </ol>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default Dashboard