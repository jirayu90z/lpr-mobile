import { IonBackButton, IonButtons, IonContent, IonHeader, IonMenu, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import AnouncementBar from '../components/AnouncementBar';
import ExploreContainer from '../components/DashboardContainer';
import MainMenu from '../components/MainMenu';
import MenuContainer from '../components/MenuContainer';
import StatusAlert from '../components/StatusAlert';


const Dashboard: React.FC = () => {
  return (
    <>
    {/* <IonMenu side="end" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>เมนูหลัก</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <MenuContainer/>
        </IonContent>
      </IonMenu> */}
    <IonPage id="main-content">
      <IonHeader>
      <IonToolbar color="tertiary">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/main"></IonBackButton>
            </IonButtons>
            <IonTitle className="ion-text-center">Dashboard</IonTitle>
          </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="white-bg">
       
        {/* <AnouncementBar /> */}

        <ExploreContainer />
      </IonContent>
    </IonPage>
    </>
  );
};

export default Dashboard;
