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


import { useState } from "react";
import SelectDateTime from "../components/SelectDateTime";
import FormDemo from "../components/FormDemo";
import StatusAlert from "../components/StatusAlert";

const AlertPage: React.FC = () => {
  const [selected, setSelected] = useState([]);
  const [modalDateTime, setModalDateTime] = useState(false);
  const options = [
    { label: "Grapes 🍇", value: "grapes" },
    { label: "Mango 🥭", value: "mango" },
    { label: "Strawberry 🍓", value: "strawberry", disabled: true },
  ];

  function setDateTime(value: any) {
    console.log(value);
    setModalDateTime(false);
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

          <FormDemo />

          {/* <div style={{ margin: ".5em" }}>
            <IonInput label="ทะเบียนรถ" labelPlacement="floating" fill="outline" placeholder="ทะเบียนรถ"></IonInput>
          </div>

          <div style={{ margin: ".5em" }}>
            <IonSelect
              aria-label="Fruit"
              placeholder="[โปรดเลือก]"
              multiple={false}
              interface="popover"
              labelPlacement="floating"
              fill="outline"
              label="จังหวัด-หน่วยงาน"
            >
              <IonSelectOption value="apples">ก</IonSelectOption>
              <IonSelectOption value="oranges">ข</IonSelectOption>
              <IonSelectOption value="bananas">ค</IonSelectOption>
            </IonSelect>
          </div>

          <div style={{ margin: ".5em" }}>
            <IonSelect
              aria-label="Fruit"
              placeholder="[โปรดเลือก]"
              multiple={true}
              interface="popover"
              labelPlacement="floating"
              fill="outline"
              label="จุดที่พบ"
            >
              <IonSelectOption value="apples">Gate 2</IonSelectOption>
              <IonSelectOption value="oranges">Gate 3</IonSelectOption>
              <IonSelectOption value="bananas">Gate 4</IonSelectOption>
            </IonSelect>
          </div>

          <div style={{ margin: ".5em" }}>
            <IonSelect
              aria-label="Fruit"
              placeholder="[โปรดเลือก]"
              multiple={false}
              interface="popover"
              labelPlacement="floating"
              fill="outline"
              label="ประเภทป้าย"
            >
              <IonSelectOption value="apples">ป้ายขาว</IonSelectOption>
              <IonSelectOption value="oranges">ป้ายเหลือง</IonSelectOption>
              <IonSelectOption value="bananas">ป้ายแดง</IonSelectOption>
            </IonSelect>
          </div>

          <div style={{ margin: ".5em" }}>
            <IonInput label="ตั้งแต่" labelPlacement="floating" fill="outline" placeholder="ตั้งแต่" onClick={() => setModalDateTime(true)}></IonInput>
          </div>
          <div style={{ margin: ".5em" }}>
            <IonInput label="จนถึง" labelPlacement="floating" fill="outline" placeholder="จนถึง" onClick={() => setModalDateTime(true)}></IonInput>
          </div> */}

          <IonModal isOpen={modalDateTime}>
            <IonHeader>
              <IonToolbar>
                <IonTitle>เลือกวันที่</IonTitle>
                <IonButtons slot="end">
                  <IonButton onClick={() => setModalDateTime(false)}>ยกเลิก</IonButton>
                </IonButtons>
              </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">{modalDateTime && <SelectDateTime onSelected={setDateTime} />}</IonContent>
          </IonModal>

          {/* <div style={{ margin: ".5em" }}>
            <IonButton size="large" expand="block" fill="solid" color="dark" className="ion-text-start" onClick={() => {}}>
              ค้นหา
            </IonButton>
          </div> */}

          <div style={{ margin: ".5em" }}>
            <table id="dashboard_table" className="dashboard_table" width="100%">
              <tr>
                <th>วัน/เวลา</th>
                <th>ทะเบียนรถ</th>
                <th>จังหวัด</th>
                <th>ภาพป้าย</th>
              </tr>
              <tr>
                <td>13/10/2023 22:10:07</td>
                <td>ขธต917</td>
                <td>นราธิวาส</td>
                <td></td>
              </tr>
              <tr>
                <td>13/10/2023 22:10:07</td>
                <td>ขธต917</td>
                <td>นราธิวาส</td>
                <td></td>
              </tr>
              <tr>
                <td>13/10/2023 22:10:07</td>
                <td>ขธต917</td>
                <td>นราธิวาส</td>
                <td></td>
              </tr>
              <tr>
                <td>13/10/2023 22:10:07</td>
                <td>ขธต917</td>
                <td>นราธิวาส</td>
                <td></td>
              </tr>
              <tr>
                <td>13/10/2023 22:10:07</td>
                <td>ขธต917</td>
                <td>นราธิวาส</td>
                <td></td>
              </tr>
            </table>
          </div>

          {/* <MultiSelect options={options} value={selected} onChange={setSelected} labelledBy="Select" /> */}
        </IonContent>
      </IonPage>
    </>
  );
};

export default AlertPage;
