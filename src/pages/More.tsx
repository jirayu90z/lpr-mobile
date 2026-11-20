import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonMenu, IonButtons, IonMenuButton, IonFooter, IonTabBar, IonTabButton, IonIcon, IonLabel, IonCard, IonCardContent, IonText, IonButton, useIonRouter } from "@ionic/react";

import MenuContainer from "../components/MenuContainer";

import { useEffect } from "react";
import StatusAlert from "../components/StatusAlert2";

import { call, chevronForward, fileTray, library, pencil, person, phonePortrait, playCircle, radio, search, share } from "ionicons/icons";
import TabMenu from "../components/TabMenu";
import { removeStorageAll } from "../apis/auth";
import { stopNotification } from "../apis/notification";
import FormSetting from "../components/FormSettings";
import IconHeader from "../components/IconHeader";

const MorePage: React.FC = () => {
  const router = useIonRouter();
  const listMenu: any = []; //["My Cases", "My Incident Report", "My Lost and Found", "FAQs", "About Us", "Contact Us"];
  useEffect(() => {
    return () => {};
  }, []);

  const serverName = "การตั้งค่า";

  return (
    <>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar className="title-bar">
            <IconHeader />
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen>
          <div className="grid">
            <div className="col-12 md:col-6 md:col-offset-3">
              <IonCard className="user-bar">
                <IonCardContent style={{ position: "relative" }}>
                  <div style={{ color: "white" }}>
                    <IonIcon slot="start" icon={person} aria-hidden="true" size="large"></IonIcon>
                  </div>
                  <div style={{ position: "absolute", top: "1.5em", left: "4em", color: "white" }}>
                    <div>
                      <IonText className="font-bold">{serverName}</IonText>
                    </div>
                    <div></div>
                  </div>

                  <div style={{ position: "absolute", top: ".5em", right: "1em" }}></div>
                </IonCardContent>
              </IonCard>

              <FormSetting />

              {listMenu.map((item: any, index: number) => (
                <IonCard key={index}>
                  <IonCardContent style={{ position: "relative" }}>
                    <div>
                      <IonIcon slot="start" icon={fileTray} aria-hidden="true" color="secondary"></IonIcon>
                    </div>
                    <div style={{ position: "absolute", top: ".8em", left: "3em" }}>
                      <IonText color="dark">{item}</IonText>
                    </div>

                    <div style={{ position: "absolute", top: "1em", right: "1em" }}>
                      <IonIcon slot="start" icon={chevronForward} aria-hidden="true" color="secondary"></IonIcon>
                    </div>
                  </IonCardContent>
                </IonCard>
              ))}

              <IonCard
                onClick={() => {
                  removeStorageAll();
                  stopNotification();
                  router.push("/", "root", "replace");
                }}
                style={{ cursor: "pointer" }}
              >
                <IonCardContent style={{ position: "relative", background: "#FFA8B5" }}>
                  <div>
                    <IonIcon slot="start" icon={share} aria-hidden="true" color="danger"></IonIcon>
                  </div>
                  <div style={{ position: "absolute", top: ".8em", left: "3em" }}>
                    <IonText color="dark">{"ออกจากระบบ"}</IonText>
                  </div>

                  <div style={{ position: "absolute", top: ".5em", right: "1em" }}></div>
                </IonCardContent>
              </IonCard>
            </div>
          </div>
        </IonContent>
        <IonFooter id="main-footer">
          <TabMenu />
        </IonFooter>
      </IonPage>
    </>
  );
};

export default MorePage;
