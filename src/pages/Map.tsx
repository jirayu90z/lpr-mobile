import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonMenu, IonButtons, IonMenuButton } from "@ionic/react";

import MenuContainer from "../components/MenuContainer";

import { useEffect, useState } from "react";

import MapComponent from "../components/MapComp";
import { getSites } from "../apis/masterdata";
import StatusAlert from "../components/StatusAlert";

const MapPage: React.FC = () => {
  const [maekerMap, setMarkerMap]: any = useState([]);

  useEffect(() => {
    getSites().then((res) => {
      if (res.ok) {
        const defaultData: any = res.data.map((data: any) => ({
          name: data.name,
          geolocation: data.maplocation,
        }));
        setMarkerMap(defaultData);
      }
    });

    // setMarkerMap([
    //   {geo:"5.796417,101.071317", name: "หน้าอำเภอเบตง dahua จยย  ขาเข้า เบตง"},
    //   {geo:"6.420398306,101.8347646", name: "หน้าอำเภอเบตง dahua รถยนต์ ขาออก เบตง"},

    // ])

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
            <IonTitle>แผนที่</IonTitle>
            <IonButtons slot="end">
            <StatusAlert />
              <IonMenuButton></IonMenuButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen className="white-bg">
          <IonHeader collapse="condense">
            <IonToolbar>
              <IonTitle size="large">แผนที่</IonTitle>
            </IonToolbar>
          </IonHeader>

          <div style={{ width: "100%", height: "100%" }}>
            <MapComponent marker={maekerMap} />
          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default MapPage;
