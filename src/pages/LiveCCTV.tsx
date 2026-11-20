import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonMenu, IonButtons, IonMenuButton, IonBackButton } from "@ionic/react";


import { useEffect, useState } from "react";

import MapComponent from "../components/MapComp";
import { getSites } from "../apis/masterdata";

const LiveCctvPage: React.FC = () => {
  const [maekerMap, setMarkerMap]: any = useState([]);

  useEffect(() => {
    getSites().then((res) => {
      if (res.ok) {
        const defaultData: any = res.data.map((data: any) => ({
          name: data.name,
          cctv_name: data.cctv_name,
          geolocation: data.maplocation,
          ipaddress: data.ipaddress,
        }));
        setMarkerMap(defaultData);
      }
    });

    // setMarkerMap([
    //   {geo:"5.796417,101.071317", name: "หน้าอำเภอเบตง dahua จยย  ขาเข้า เบตง"},
    //   {geo:"6.420398306,101.8347646", name: "หน้าอำเภอเบตง dahua รถยนต์ ขาออก เบตง"},

    // ])

    return () => { };
  }, []);

  return (
    <>
      <IonPage>
        <IonHeader >
          <IonToolbar color="tertiary">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/main"></IonBackButton>
            </IonButtons>
            <IonTitle className="ion-text-center">Live View Map</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen className="white-bg">


          <div style={{ width: "100%", height: "100%" }}>
            <MapComponent marker={maekerMap} />
          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default LiveCctvPage;
