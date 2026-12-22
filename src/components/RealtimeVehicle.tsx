import { IonCol, IonGrid, IonRow, IonText, useIonRouter } from "@ionic/react";
import _ from "lodash";
import { MultiSelect } from "primereact/multiselect";
import React, { useEffect, useState } from "react";

import { getTransactBySide } from "../apis/alldata";
import { getLastTransactId } from "../apis/checkbacklist";
import { getSites } from "../apis/masterdata";
import { convertField, dateFormatSpace } from "../utils/format";
import { typePlateOpts } from "../utils/masterData";

import PlateResult from "./PlateResult2";

let loopRealTime: any = null;
let lastTransactionId: any = 0;

function RealtimeVehicle(): any {
  const router = useIonRouter();
  const [selectedCities, setSelectedCities] = useState([]);
  const [allGate, setAllGate] = useState([]);

  const [transactData, setTransactData] = useState([]);

  function getApiTransacts(value: any) {
    if (!_.isEmpty(value)) {
      const s = _.join(
        value.map((v: any) => v.code),
        "_",
      );
      getTransactBySide(s).then((res: any) => {
        if (res.status === 200) {
          // console.log(res.data);
          const d = res.data;
          const arr: any = [];
          d.forEach((e: any, index: number) => {
            if (typeof e === "object" && index < 7) {
              arr.push(e);
            }
          });
          setTransactData(arr);
        }
      });
    } else {
      //
    }
  }

  async function getLastTransId() {
    try {
      const res = await getLastTransactId();
      if (res.status === 200) {
        const newTransactId = res.data;
        console.log("Last Transaction ID", newTransactId, lastTransactionId);

        if (newTransactId > lastTransactionId) {
          lastTransactionId = newTransactId;
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    } catch {
      return false;
    }
  }

  function changeSite(value: any) {
    setSelectedCities(value);
    getApiTransacts(value);
    setTransactData([]);

    clearInterval(loopRealTime);
    loopRealTime = null;

    if (loopRealTime === null) {
      loopRealTime = setInterval(async () => {
        const checklastId = await getLastTransId();
        if (checklastId) getApiTransacts(value);
      }, 5000);
    }
  }

  useEffect(() => {
    getSites().then(async (res) => {
      if (res.ok) {
        const defaultData: any = res.data.map((data: any) => ({
          name: data.cctv_name,
          code: data.cctv_id,
        }));
        setAllGate(defaultData);
        setSelectedCities(defaultData);
        const checklastId = await getLastTransId();
        if (checklastId) getApiTransacts(defaultData);

        // console.log(loopRealTime);
        if (loopRealTime === null) {
          loopRealTime = setInterval(async () => {
            const checklastId = await getLastTransId();
            if (checklastId) getApiTransacts(defaultData);
          }, 5000);
        }
      }
    });

    return () => {
      clearInterval(loopRealTime);
      loopRealTime = null;
      lastTransactionId = 0;
    };
  }, []);

  return (
    <div style={{ padding: "0.5em", background: "#E0EDF5" }}>
      <IonGrid>
        <IonRow>
          <IonCol size="auto">
            <h1>
              <IonText color="secondary">Vehicle Detection</IonText>
            </h1>
          </IonCol>
          <IonCol style={{ textAlign: "right", paddingTop: "2em" }}>
            <IonText
              color="secondary"
              style={{ cursor: "pointer" }}
              onClick={() => {
                router.push("/transacts", "forward", "replace");
              }}
            >
              See More
            </IonText>
          </IonCol>
        </IonRow>
      </IonGrid>

      <div style={{ margin: ".5em 0em" }}>
        <MultiSelect
          value={selectedCities}
          onChange={(e) => {
            changeSite(e.value);
          }}
          options={allGate}
          optionLabel="name"
          placeholder="จุดที่พบ"
          maxSelectedLabels={1}
          style={{ width: "100%", color: "black" }}
          selectAllLabel="ทุกจุดที่ตรวจพบ"
          selectedItemsLabel={allGate.length === selectedCities.length ? "ทุกจุดที่ตรวจพบ" : "{0} รายการ"}
        />
      </div>
      <table id="dashboard_table_trans" className="dashboard_table" width="100%" style={{ marginBottom: "2em" }}>
        <thead>
          <tr>
            <th>วันที่-เวลา</th>
            <th>ป้ายทะเบียนรถ</th>
            <th>ประเภทรถ</th>
          </tr>
        </thead>
        <tbody>
          {transactData.map((a: any, i) => (
            <tr key={i}>
              <td>{dateFormatSpace(a.timestamp, "date")}<br/>{dateFormatSpace(a.timestamp, "time")}</td>
              <td>
                <PlateResult plate={a.plate_number} province={a.province_organization || ""} color={convertField(typePlateOpts, a.platetype || "")} />
              </td>
              <td>{a.cartype}</td>
              {/* <td>
                <img
                  src={`${a.image_plate}`}
                  style={{ maxWidth: "25vw" }}
                  onError={({ currentTarget }) => {
                    currentTarget.onerror = null; // prevents looping
                    currentTarget.src = "/img/loadplate.jpg";
                  }}
                />
              </td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RealtimeVehicle;
