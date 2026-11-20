import { IonIcon, IonLabel, IonTabBar, IonTabButton, useIonRouter } from "@ionic/react";
import { albums, ellipsisHorizontalCircle, fileTrayFull, home, camera, menu } from "ionicons/icons";
import { getAllowBlacklist } from "../apis/config";

function TabMenu() {
  const router = useIonRouter();
  function goLink(path: string) {
    router.push(path, "root", "replace");
  }
  function checkLink(path: string) {
    return router.routeInfo.pathname === path;
  }

  const allowBlacklist = getAllowBlacklist();
  console.log({allowBlacklist})

  return (
    <IonTabBar slot="bottom">
      <IonTabButton tab="home" onClick={() => goLink("/main")} selected={checkLink("/main")}>
        <IonIcon icon={home} />
        <IonLabel>หน้าแรก</IonLabel>
      </IonTabButton>

      <IonTabButton tab="recognize" onClick={() => goLink("/recognize")} selected={checkLink("/recognize")}>
        <IonIcon icon={albums} size="large" />
        <IonLabel>อ่านป้าย</IonLabel>
      </IonTabButton>

      {allowBlacklist && (
        <IonTabButton tab="news" onClick={() => goLink("/news")} selected={checkLink("/news")}>
          <IonIcon icon={fileTrayFull} size="large" />
          <IonLabel>รถต้องสงสัย</IonLabel>
        </IonTabButton>
      )}

      {/* <IonTabButton tab="library" href="/report">
        <IonIcon icon={fileTrayFull} />
        <IonLabel>Report</IonLabel>
      </IonTabButton> */}

      <IonTabButton tab="more" onClick={() => goLink("/more")} selected={checkLink("/more")}>
        <IonIcon icon={menu} />
        <IonLabel>อื่นๆ</IonLabel>
      </IonTabButton>
    </IonTabBar>
  );
}

export default TabMenu;
