import { IonButton, IonDatetime } from "@ionic/react";
import { useState } from "react";

function SelectDateTime(attr: any): any {
  const [dateTime, setDateTime]: any = useState("");
  return (
    <div>
      <div style={{ width: "100%" }}>
        <IonDatetime
          locale="th-TH"
          onIonChange={(e:any) => {
            setDateTime(e.detail.value);
          }}
          style={{ position: "relative", left: "50%", transform: "translate(-50%, 0%)" }}
        >
          <span slot="time-label">เวลา</span>
        </IonDatetime>
      </div>

      <IonButton
        size="large"
        expand="block"
        fill="solid"
        color="dark"
        className="ion-text-start"
        disabled={dateTime === ""}
        onClick={() => {
          attr.onSelected(dateTime);
        }}
      >
        ตกลง
      </IonButton>
    </div>
  );
}
export default SelectDateTime;
