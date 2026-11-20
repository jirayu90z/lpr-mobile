import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonMenu,
  IonButtons,
  IonMenuButton,
  IonFooter,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
  useIonRouter,
  IonRow,
  IonCol,
} from "@ionic/react";

import { useEffect, useState } from "react";
import StatusAlert from "../components/StatusAlert";
import AnouncementBar from "../components/AnouncementBar";
import MainMenu from "../components/MainMenu";
import Banner from "../components/Banner";
import IncidentReport from "../components/IncidentReport";
import LostAndFound from "../components/LostAndFound";
import NewsList from "../components/NewsList";
import { library, playCircle, radio, search } from "ionicons/icons";
import TabMenu from "../components/TabMenu";
import DashboardMini from "../components/DashboardMini";
import RealtimeVehicle from "../components/RealtimeVehicle";
import RealtimeBlacklist from "../components/RealtimeBlacklist";
import PopupNotice from "../components/PopupNotice";

import { getDashboard } from "../apis/dashboard";
import { getLastAlertId } from "../apis/checkbacklist";
import IconHeader from "../components/IconHeader";

const MainPage: React.FC = () => {
  const router = useIonRouter();
  const [notice, setNotice] = useState(false);
  const [dashboardData, setDashboardData] = useState<any>({});

  document.addEventListener("push-alert-car", function (e: any) {
    console.log(JSON.stringify(e.detail.extra)); // Prints "Example of an event"
    e.preventDefault();
    getLastAlertId().then((res) => {
      if (res.status === 200) {
        const newAlertId = res.data[0];
        router.push("/notification/" + newAlertId, "root", "replace");
      }
    });
  });

  useEffect(() => {
    summaryDashboard();

    return () => {};
  }, []);

  function closeNotice() {
    setNotice(false);
  }

  function summaryDashboard() {
    const day = 0;
    const toDate = new Date(new Date().getTime() - 0 * 24 * 3600 * 1000);
    const fromDate = new Date(new Date().getTime() - day * (24 * 3600 * 1000));

    const from = fromDate.toISOString().substr(0, 10);
    const to = toDate.toISOString().substr(0, 10);

    getDashboard(from, to, day)
      .then((res) => {
        if (res.status === 200) {
          setDashboardData(res.data);
          if (router.routeInfo.search) {
            setNotice(true);
          }
        }
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {});
  }

  return (
    <>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar className="title-bar">
            <IconHeader />
            <IonButtons slot="end">
              <StatusAlert />
              {/* <IonMenuButton></IonMenuButton> */}
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen>
          <div className="sticky-top" style={{ zIndex: 99 }}>
            <AnouncementBar count={dashboardData.amountalert || 0} />
          </div>

          <MainMenu />
          <DashboardMini />
          <IonRow>
            <IonCol size="12" sizeMd="6" style={{ padding: "0em",  background: "#E0DDDD" }}>
              <RealtimeBlacklist />
            </IonCol>
            <IonCol size="12" sizeMd="6" style={{ padding: "0em", background: "#E0EDF5" }}>
              <RealtimeVehicle />
            </IonCol>
          </IonRow>

          {notice && <PopupNotice closeNotice={closeNotice} data={dashboardData} />}
        </IonContent>
        <IonFooter>
          <TabMenu />
        </IonFooter>
      </IonPage>
    </>
  );
};

export default MainPage;
