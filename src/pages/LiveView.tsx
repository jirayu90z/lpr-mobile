import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonMenu,
  IonButtons,
  IonMenuButton,
  IonBackButton,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonLabel,
} from "@ionic/react";
// import ExploreContainer from "../components/DashboardContainer";
import MenuContainer from "../components/MenuContainer";
import CameraContainer from "../components/CameraContainer";

import { useEffect, useState } from "react";
import StatusAlert from "../components/StatusAlert";
import { tv, desktop, settings, albums } from "ionicons/icons";
import CameraList from "../components/CameraList";

const LiveViewPage: React.FC = () => {

  const [tab, setTab] = useState("live")
  useEffect(() => {
    return () => {};
  }, []);

  return (
    <>
      {/* <IonMenu side="end" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>เมนูหลัก</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <MenuContainer />
        </IonContent>
      </IonMenu> */}
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref="/main" color={"secondary"}></IonBackButton>
            </IonButtons>
            <IonTitle className="ion-text-left">Live View Map</IonTitle>
          </IonToolbar>
          <IonToolbar>
            <IonSegment value={tab} onIonChange={(e:any)=>{setTab(e.target.value||"")}}>
              <IonSegmentButton value="live">
                <IonLabel>
                  <IonIcon icon={desktop} size="large" />
                </IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="list">
                <IonLabel>
                  <IonIcon icon={albums} size="large" />
                </IonLabel>
              </IonSegmentButton>
            </IonSegment>
          </IonToolbar>
        </IonHeader>

        <IonContent fullscreen>
          <div style={{ padding: "0em" }}>
            {tab==="live" && <CameraContainer />}
            {tab==="list" && <CameraList />}
          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default LiveViewPage;
