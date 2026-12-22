import { IonCol, IonGrid, IonRow, IonText } from "@ionic/react";
import React from "react";

import ListData from "./ListData";

function IncidentReport():any {
  return (
    <div style={{padding: "0.5em"}}>
      <IonGrid>
        <IonRow>
          <IonCol size="auto">
            <h1>Incident Report</h1>
          </IonCol>
          <IonCol style={{ textAlign: "right", paddingTop: "2em" }}>
            <IonText color="secondary">See More</IonText>
          </IonCol>
        </IonRow>
      </IonGrid>
      {[{},{},{}].map((item,index)=>(<ListData key={index}/>))}
      
    </div>
  );
}

export default IncidentReport;
