import React from "react";
import { IonButton, IonGrid, IonCol, IonRow, IonText } from "@ionic/react";
import { getIsMockupData, getPermissions } from "../apis/config";
function MainMenu() {
  const user: any = getPermissions();

  return (
    <IonGrid id="main-menu-app">
      <IonRow>
        {(getIsMockupData() === true || user.permissions === "all" || user.show_map === "1") && (
          <IonCol size="4" sizeMd="3">
            <IonButton color="light" expand="block" routerLink="/liveview" routerDirection="forward">
              <div>
                <img src="./img/menu1.png" style={{ height: "60px" }} />
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">Live View Map</IonText>
                </p>
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">ดูแผนที่</IonText>
                </p>
              </div>
            </IonButton>
          </IonCol>
        )}

        {(getIsMockupData() === true || user.permissions === "all" || user.show_dashboard === "1") && (
          <IonCol size="4" sizeMd="3">
            <IonButton color="light" expand="block" routerLink="/dashboard" routerDirection="forward">
              <div>
                <img src="./img/menu2.png" style={{ height: "60px" }} />
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">Dashboard</IonText>
                </p>
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">แดชบอร์ด</IonText>
                </p>
              </div>
            </IonButton>
          </IonCol>
        )}

        {(getIsMockupData() === true || user.permissions === "all" || user.show_vehicle === "1") && (
          <IonCol size="4" sizeMd="3">
            <IonButton color="light" expand="block" routerLink="/vehicle" routerDirection="forward">
              <div>
                <img src="./img/menu3.png" style={{ height: "60px" }} />
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">Vehicle Info</IonText>
                </p>
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">ข้อมูลรถ</IonText>
                </p>
              </div>
            </IonButton>
          </IonCol>
        )}

        {(getIsMockupData() === true || user.permissions === "all" || user.show_transaction === "1") && (
          <IonCol size="4" sizeMd="3">
            <IonButton color="light" expand="block" routerLink="/transacts" routerDirection="forward">
              <div>
                <img src="./img/menu4.png" style={{ height: "60px" }} />
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">Vehicle Search</IonText>
                </p>
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">รถที่ตรวจพบ</IonText>
                </p>
              </div>
            </IonButton>
          </IonCol>
        )}

        {(user.permissions === "all" || user.show_alert === "1") && (
          <IonCol size="4" sizeMd="3">
            <IonButton color="light" expand="block" routerLink="/alert" routerDirection="forward">
              <div>
                <img src="./img/menu5.png" style={{ height: "60px" }} />
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">Alarm Infomation</IonText>
                </p>
                <p style={{ textWrap: "nowrap", margin: "4px 0" }}>
                  <IonText color="dark">แจ้งเตือนรถ</IonText>
                </p>
              </div>
            </IonButton>
          </IonCol>
        )}

        {/* <IonCol size="4">
          <IonButton color="light" expand="block" routerLink="/report" routerDirection="root">
            <div>
              <img src="./img/menu6.png" style={{ height: "60px" }} />
              <p>
                <IonText color="dark">Report</IonText>
              </p>
            </div>
          </IonButton>
        </IonCol> */}
      </IonRow>
    </IonGrid>
  );
}

export default MainMenu;
