import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonMenu,
  IonButtons,
  IonMenuButton,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonInput,
  IonButton,
  IonModal,
  IonBackButton,
  IonCard,
  IonThumbnail,
  IonLabel,
  IonText,
  IonIcon,
  IonSpinner,
  useIonRouter,
} from "@ionic/react";

import { arrowBack, calendarClear } from "ionicons/icons";

import MenuContainer from "../components/MenuContainer";

import { useEffect, useState } from "react";
import SelectDateTime from "../components/SelectDateTime";
import FormDemo from "../components/FormDemo";
import StatusAlert from "../components/StatusAlert";
import { getAlert } from "../apis/alldata";
import { dateFormat } from "../utils/format";
import PopupLastAlert from "../components/PopupLastAlert";
import { useParams } from "react-router-dom";

const NotificationDetailPage: React.FC = () => {
  const [notiData, setNotiData] = useState([]);
  const [loading, setLoading] = useState(false);

  const router = useIonRouter();

  let { id }: any = useParams();

  useEffect(() => {
    console.log(id);
  }, []);

  return (
    <>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar color={"tertiary"}>
            <IonButtons
              slot="start"
              onClick={() => {
                if (router.canGoBack()) {
                  router.goBack();
                } else {
                  router.push("/main", "root", "replace");
                }
              }}
            >
              <IonButton>
                <IonIcon slot="start" icon={arrowBack}></IonIcon>
                ย้อนกลับ
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen className="white-bg">
          <PopupLastAlert id={id || 0} />
        </IonContent>
      </IonPage>
    </>
  );
};

export default NotificationDetailPage;
