import { IonCol, IonGrid, IonRow, IonText, useIonRouter } from "@ionic/react";
import React from "react";

import ListData from "./ListData";

function LostAndFound():any {
  const router = useIonRouter();
  return (
    <div style={{padding: "0.5em", background: "#E0EDF5"}}>
      <IonGrid>
        <IonRow>
          <IonCol size="auto">
            <h1>Lost & Found</h1>
          </IonCol>
          <IonCol style={{ textAlign: "right", paddingTop: "2em" }}>
            <IonText color="secondary" onClick={()=>{
              router.push("/dashboard", "forward", "replace");
            }}>See More</IonText>
          </IonCol>
        </IonRow>
      </IonGrid>
      {[{},{},{}].map((item,index)=>(<ListData key={index}/>))}
      
    </div>
  );
}

export default LostAndFound;
