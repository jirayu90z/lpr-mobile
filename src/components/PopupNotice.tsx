import { IonText } from "@ionic/react";
import React from "react";

function PopupNotice({ closeNotice, data }: any) {
  console.log(data)
  return (
    <div id="popupNotice" className="overlay show">
      <div className="popup">
        <h2 className="text-center">Notice</h2>
        <a className="close" onClick={closeNotice}>
          &times;
        </a>
        <div className="content" style={{color:"black"}}>
          <p className="text-center"><img src="/img/notice.png" style={{width:"128px"}}/></p>
          <p className="text-center">พบการแจ้งเตือนจากรถต้องสงสัย<br/>จำนวน <IonText color={"danger"}><b>{(data.amountalert || 0).toLocaleString("th")}</b></IonText> คัน</p>
          <p className="text-center">จำนวนรถทั้งหมดในวันนี้<br/><IonText color={"secondary"}><b>{(data.amountallcartype || 0).toLocaleString("th")}</b></IonText> คัน</p>
        </div>
      </div>
    </div>
  );
}

export default PopupNotice;
