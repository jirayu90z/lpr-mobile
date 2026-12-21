import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonMenu, IonButtons, IonMenuButton, IonItem, IonSelect, IonSelectOption, IonInput, IonButton, IonModal, IonBackButton, IonCard, IonThumbnail, IonLabel, IonText, IonIcon, IonSpinner } from "@ionic/react";

import { warningSharp, timeSharp } from "ionicons/icons";

import MenuContainer from "../components/MenuContainer";

import { useEffect, useState } from "react";
import SelectDateTime from "../components/SelectDateTime";
import FormDemo from "../components/FormDemo";
import StatusAlert from "../components/StatusAlert";
import { getAlert } from "../apis/alldata";
import { dateFormat } from "../utils/format";
import { useIonRouter } from "@ionic/react";
import { getAlertType, getAlertTypeColor } from "../apis/checkbacklist";

const NotificationPage: React.FC = () => {
  const [notiData, setNotiData] = useState([]);
  const [loading, setLoading] = useState(false);

  const router = useIonRouter();

  function getApiAlert() {
    setLoading(true);
    getAlert()
      .then((res: any) => {
        if (res.status === 200) {
          console.log(res.data);
          const d = res.data;
          const arr: any = [];
          d.forEach((e: any) => {
            if (typeof e === "object") {
              arr.push(e);
            }
          });
          console.log(arr);
          setNotiData(arr);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    getApiAlert();
  }, []);

  const statusAlert: any = {
    acknowledge: "#283593",
    reject: "#546E7A",
  };

  const NotificationList = ({ title, date, detail, image, dataId, remark, type }: any) => (
    <IonCard>
      <IonItem
        onClick={() => {
          router.push("/notification/" + dataId, "forward", "push");
        }}
      >
        <IonThumbnail slot="start" style={{ width: "120px" }} >
          <img
            src={`${image && image !== "" ? image : "/img/loadplate.jpg"}`}
            onError={({ currentTarget }) => {
              currentTarget.onerror = null; // prevents looping
              currentTarget.src = "/img/loadplate.jpg";
            }}
  
          />
        </IonThumbnail>
        <IonLabel>
          <div className="font-bold text-lg" style={{ color: statusAlert[remark] ?? "#B71C1C", paddingBottom: "5px" }}>
            {title}
          </div>
          <p style={{ color: getAlertTypeColor(type) }}>
            <span style={{ border: "1px solid", padding: "2px 4px", borderRadius: "4px" }}>
              <IonIcon icon={warningSharp}></IonIcon> {getAlertType(type)}
            </span>
          </p>
          <p>
            <IonIcon icon={timeSharp}></IonIcon> {dateFormat(date)}
          </p>
        </IonLabel>
      </IonItem>
    </IonCard>
  );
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
          <IonToolbar color="tertiary">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/main"></IonBackButton>
            </IonButtons>
            <IonTitle className="ion-text-center">Notification</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen className="white-bg">
          {loading && (
            <div style={{ padding: "1em", textAlign: "center" }}>
              <IonSpinner></IonSpinner>
            </div>
          )}
          {notiData.map((item: any, index) => (
            <NotificationList key={index} title={`${item.plate_number} ${item.province_organization}`} date={item.timestamp} detail={`จุดที่พบ: ${item.site_name}`} image={item.image_plate} dataId={item.id} remark={item.remark} type={item.blacklisttype} />
          ))}
        </IonContent>
      </IonPage>
    </>
  );
};

export default NotificationPage;
