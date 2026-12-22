import type { IonModalCustomEvent, OverlayEventDetail } from "@ionic/core";
import {  IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonModal, IonToolbar, useIonRouter } from "@ionic/react";
import { notificationsSharp } from "ionicons/icons";
import { useEffect, useRef, useState } from "react";

//import CheckAlert from "./CheckAlert";
import PopupLastAlert from "./PopupLastAlert";

function StatusAlert(): any {
  const [display, setDisplay] = useState<boolean>(false);

  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [alertId, setAlertId] = useState(0);

  const modal = useRef<HTMLIonModalElement>(null);
  const router = useIonRouter();

  useEffect(() => {
    setTimeout(() => {
      setDisplay(true);
    }, 100);

    return () => {};
  }, []);

  function onWillDismiss(ev: IonModalCustomEvent<OverlayEventDetail<any>>): void {
    console.log("onWillDismiss", ev.detail.data, ev.detail.role);
    setAlertId(0);
  }

  function onClickAlert() {
    // if (alertId) {
    //   setIsOpenAlert(true);
    // }
    router.push("/notification", "forward", "replace");
  }

  return (
    <>
      {display && (
        <>
          {!isOpenAlert && (
            <IonButton
              fill="clear"
              onClick={() => {
                onClickAlert();
              }}
              style={{ position: "relative" }}
            >
              {/* <CheckAlert onLastAlertId={(id: any) => setAlertId(id)} /> */}

              <IonIcon icon={notificationsSharp} size="large" color="secondary"></IonIcon>
              {/* <IonBadge slot="end" color="danger" style={{position:"absloute"}}>1</IonBadge> */}
            </IonButton>
          )}
        </>
      )}

      <audio id="audioAlert" controls muted autoPlay style={{ display: "none" }}>
        <source src="/audio/human_warnalert.mp3" type="audio/mpeg"></source>
      </audio>

      <IonModal
        ref={modal}
        isOpen={isOpenAlert}
        onWillDismiss={(ev) => onWillDismiss(ev)}
        onDidDismiss={() => {
          setIsOpenAlert(false);
        }}
      >
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="end">
              <IonButton
                onClick={() => {
                  modal.current?.dismiss();
                }}
              >
                ปิด
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <PopupLastAlert id={alertId} />
        </IonContent>
      </IonModal>
    </>
  );
}

export default StatusAlert;
