import { IonIcon } from "@ionic/react";
import { ellipseSharp } from "ionicons/icons";
import { getLastAlertId, getLastAlertDetailById } from "../apis/checkbacklist";
import { useEffect, useState } from "react";
import _ from "lodash";
import { notificationsSharp } from "ionicons/icons";




function CheckAlert({ onLastAlertId }: any) {
  const [isAlert, setIsAlert] = useState<boolean>(false);



  useEffect(() => {
  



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
