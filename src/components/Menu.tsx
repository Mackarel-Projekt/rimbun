import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
} from '@ionic/react'
import { useLocation } from 'react-router-dom'
import { gridOutline, scanOutline } from 'ionicons/icons'
import './Menu.css'

interface AppPage {
  url: string
  icon: string
  title: string
}

const appPages: AppPage[] = [
  { title: 'Dashboard', url: '/dashboard', icon: gridOutline },
  { title: 'New Scan', url: '/scan', icon: scanOutline },
]

const Menu: React.FC = () => {
  const location = useLocation()

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list">
          <IonListHeader>Receipt Tracker</IonListHeader>
          {appPages.map((page, index) => (
            <IonMenuToggle key={index} autoHide={false}>
              <IonItem
                className={location.pathname === page.url ? 'selected' : ''}
                routerLink={page.url}
                routerDirection="none"
                lines="none"
                detail={false}
              >
                <IonIcon aria-hidden="true" slot="start" icon={page.icon} />
                <IonLabel>{page.title}</IonLabel>
              </IonItem>
            </IonMenuToggle>
          ))}
        </IonList>
      </IonContent>
    </IonMenu>
  )
}

export default Menu