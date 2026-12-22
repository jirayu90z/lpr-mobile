import { IonIcon } from "@ionic/react";
import { notificationsSharp } from "ionicons/icons";
import _ from "lodash";
import { useEffect, useState } from "react";


function CheckAlert({ onLastAlertId }: { onLastAlertId: (id: number) => void }): any {
  const [isAlert] = useState<boolean>(false);



  useEffect(() => {
  

    console.log(onLastAlertId);

    return () => {
    
    };
  }, []);

  return (
    <>
      {isAlert && (
        <IonIcon slot="end" icon={notificationsSharp} color={"danger"} size="large" className={"blink"}></IonIcon>
      )}
      {!isAlert && <IonIcon slot="end" icon={notificationsSharp} color={"medium"} size="large"></IonIcon>}
      {/* {isAlert ? "แจ้งเตือน" : "ปกติ"} */}
    </>
  );
}

export default CheckAlert;
