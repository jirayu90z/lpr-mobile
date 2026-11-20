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
} from "@ionic/react";

import MenuContainer from "../components/MenuContainer";
import { MultiSelect } from "primereact/multiselect";
import { getSites } from "../apis/masterdata";
import { useEffect, useState } from "react";
import SelectDateTime from "../components/SelectDateTime";
import { getAlert, getTransactBySide } from "../apis/alldata";
import { dateFormat } from "../utils/format";
import _ from "lodash";
import StatusAlert from "../components/StatusAlert";

const RealTimePage: React.FC = () => {
  const [tab, setTab] = useState(1);
  const [modalDateTime, setModalDateTime] = useState(false);

  const [selectedCities, setSelectedCities] = useState([]);
  const [allGate, setAllGate] = useState([]);

  const [alertData, setAlertData] = useState([]);
  const [transactData, setTransactData] = useState([]);

  useEffect(() => {
    getSites().then((res) => {
      if (res.ok) {
        const defaultData: any = res.data.map((data: any) => ({
          name: data.name,
          code: data.id,
        }));
        setAllGate(defaultData);
        setSelectedCities(defaultData);
        getApiTransacts(defaultData);
      }
    });

    getApiAlert();
    

    return () => {};
  }, []);

  const cities = [
    { name: "Gate 1", code: "NY" },
    { name: "Gate 2", code: "RM" },
    { name: "Gate 3", code: "LDN" },
    { name: "Gate 4", code: "IST" },
    { name: "Gate 5", code: "PRS" },
  ];

  const options = [
    { label: "Grapes 🍇", value: "grapes" },
    { label: "Mango 🥭", value: "mango" },
    { label: "Strawberry 🍓", value: "strawberry", disabled: true },
  ];

  function setDateTime(value: any) {
    console.log(value);
    setModalDateTime(false);
  }

  function changeTab(value: any) {
    setTab(value);
  }

  function getApiAlert() {
    getAlert().then((res: any) => {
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
        setAlertData(arr);
      }
    });
  }

  function getApiTransacts(value: any) {
    if (!_.isEmpty(value)) {
      const s = _.join(
        value.map((v: any) => v.code),
        "_"
      );
      getTransactBySide(s).then((res: any) => {
        if (res.status === 200) {
          console.log(res.data);
          const d = res.data;
          const arr: any = [];
          d.forEach((e: any) => {
            if (typeof e === "object") {
              arr.push(e);
            }
          });
          setTransactData(arr);
        }
      });
    } else {
      setTransactData([]);
    }
  }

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
            <IonTitle>การแจ้งเตือน</IonTitle>
            <IonButtons slot="end">
            <StatusAlert />
              <IonMenuButton></IonMenuButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen>
          <IonHeader collapse="condense">
            <IonToolbar>
              <IonTitle size="large">การแจ้งเตือน</IonTitle>
            </IonToolbar>
          </IonHeader>

          <div style={{ textAlign: "center" }}>
            <IonButton fill={tab === 1 ? "solid" : "outline"} onClick={() => changeTab(1)}>
              การแจ้งเตือน
            </IonButton>
            <IonButton fill={tab === 2 ? "solid" : "outline"} onClick={() => changeTab(2)}>
              รถที่ตรวจพบ
            </IonButton>
          </div>

          <div style={{ margin: ".5em", display: tab === 1 ? "block" : "none" }}>
            <h2>การแจ้งเตือน</h2>
            <table id="dashboard_table_alert" className="dashboard_table" width="100%">
              <thead>
                <tr>
                  <th>วันที่-เวลา</th>
                  <th>ทะเบียนรถ</th>
                  <th>จังหวัด</th>
                  <th>ภาพป้าย</th>
                </tr>
              </thead>
              <tbody>
                {alertData.map((a: any, i) => (
                  <tr key={i}>
                    <td>{dateFormat(a.timestamp)}</td>
                    <td>{a.plate_number}</td>
                    <td>{a.province_organization}</td>
                    <td>
                      <img src={`data:image/jpeg;base64,${a.image_plate}`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ margin: ".5em", display: tab === 2 ? "block" : "none" }}>
            <h2>รถที่ตรวจพบ</h2>

            <div style={{ margin: ".5em 0em" }}>
              <MultiSelect
                value={selectedCities}
                onChange={(e) => {
                  setSelectedCities(e.value);
                  getApiTransacts(e.value);
                }}
                options={allGate}
                optionLabel="name"
                placeholder="จุดที่พบ"
                maxSelectedLabels={1}
                style={{ width: "100%" }}
                selectAllLabel="ทุกจุดที่ตรวจพบ"
                selectedItemsLabel={allGate.length === selectedCities.length ? "ทุกจุดที่ตรวจพบ" : "{0} รายการ"}
              />
            </div>
            <table id="dashboard_table_trans" className="dashboard_table" width="100%">
              <thead>
                <tr>
                  <th>วันที่-เวลา</th>
                  <th>ทะเบียนรถ</th>
                  <th>จังหวัด</th>
                  <th>ภาพป้าย</th>
                </tr>
              </thead>
              <tbody>
                {transactData.map((a: any, i) => (
                  <tr key={i}>
                    <td>{dateFormat(a.timestamp)}</td>
                    <td>{a.plate_number}</td>
                    <td>{a.province_organization}</td>
                    <td>
                      <img src={`data:image/jpeg;base64,${a.image_plate}`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default RealTimePage;
