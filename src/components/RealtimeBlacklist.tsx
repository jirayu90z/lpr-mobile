import { IonCol, IonGrid, IonRow, IonText, useIonRouter } from "@ionic/react";
import { useEffect, useState } from "react";

import { getAlert } from "../apis/alldata";
import { getAlertType, getAlertTypeColor, getLastAlertId } from "../apis/checkbacklist";
import { convertField, dateFormatSpace } from "../utils/format";
import { typePlateOpts } from "../utils/masterData";

import PlateResult from "./PlateResult2";

let loopAlert: any = null;
let lastAlertById: any = 0;

function RealtimeBlacklist(): any {
  const router = useIonRouter();

  const [alertData, setAlertData] = useState([]);

  function getApiAlert() {
    getLastAlertId().then((res) => {
      if (res.status === 200) {
        const newAlertId = res.data[0];
        console.log("Last Alert ID", newAlertId, lastAlertById);
        if (newAlertId > lastAlertById) {
          getAlert().then((res: any) => {
            if (res.status === 200) {
              // console.log(res.data);
              const d = res.data;
              const arr: any = [];
              d.forEach((e: any, index: number) => {
                if (typeof e === "object" && index < 7) {
                  arr.push(e);
                }
              });

              setAlertData(arr);
            }
          });
        }

        lastAlertById = newAlertId;
      }
    });
  }

  useEffect(() => {
    // console.log(loopAlert);
    if (loopAlert === null) {
      getApiAlert();
      loopAlert = setInterval(() => {
        getApiAlert();
      }, 5000);
    }

    return () => {
      clearInterval(loopAlert);
      loopAlert = null;
      lastAlertById = 0;
    };
  }, []);

  return (
    <div style={{ padding: "0.5em", background: "#E0DDDD" }}>
      <IonGrid>
        <IonRow>
          <IonCol size="auto">
            <h1>
              <IonText color="danger">Vehicle Alert</IonText>
            </h1>
          </IonCol>
          <IonCol style={{ textAlign: "right", paddingTop: "2em" }}>
            <IonText
              color="danger"
              style={{ cursor: "pointer" }}
              onClick={() => {
                router.push("/alert", "forward", "replace");
              }}
            >
              See More
            </IonText>
          </IonCol>
        </IonRow>
      </IonGrid>

      <table id="dashboard_table_alert" className="dashboard_table" width="100%" style={{ marginBottom: "2em" }}>
        <thead>
          <tr>
            <th>วันที่-เวลา</th>
            <th>ป้ายทะเบียนรถ</th>
            <th>เฝ้าระวัง</th>
            <th>ภาพป้าย</th>
          </tr>
        </thead>
        <tbody>
          {alertData.map((a: any, i) => (
            <tr key={i}>
              <td>{dateFormatSpace(a.timestamp, "date")}<br />{dateFormatSpace(a.timestamp, "time")}</td>
              <td><PlateResult plate={a.plate_number} province={a.province_organization || ""} color={convertField(typePlateOpts, a.platetype || "")} /></td>
              <td><span style={{ border: "1px solid", padding: "2px 4px", borderRadius: "4px", color: getAlertTypeColor(a.blacklisttype) }}>{getAlertType(a.blacklisttype)}</span></td>
              <td>
                <img
                  src={`${(a.image_plate && a.image_plate !== "") ? a.image_plate : "/img/loadplate.jpg"}`}
                  style={{ maxWidth: "25vw" }}
                  onError={({ currentTarget }) => {
                    currentTarget.onerror = null; // prevents looping
                    currentTarget.src = "/img/loadplate.jpg";
                  }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RealtimeBlacklist;
