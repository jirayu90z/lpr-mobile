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
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getAlert } from "../apis/alldata";
import FormDemo from "../components/FormDemo";
import MenuContainer from "../components/MenuContainer";
import PopupLastAlert from "../components/PopupLastAlert";
import SelectDateTime from "../components/SelectDateTime";
import StatusAlert from "../components/StatusAlert";
import { dateFormat } from "../utils/format";

const NotificationDetailPage: React.FC = () => {
  const [notiData, setNotiData] = useState([]);
  const [loading, setLoading] = useState(false);

  const router = useIonRouter();

  const { id }: any = useParams();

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
