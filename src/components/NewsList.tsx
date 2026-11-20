import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCol,
  IonGrid,
  IonRow,
  IonText,
} from "@ionic/react";

function NewsList() {
  return (
    <div style={{ padding: "0.5em", background: "#FFEDED" }}>
      <IonGrid>
        <IonRow>
          <IonCol size="auto">
            <h1>News</h1>
          </IonCol>
          <IonCol style={{ textAlign: "right", paddingTop: "2em" }}>
            <IonText color="secondary">See More</IonText>
          </IonCol>
        </IonRow>
      </IonGrid>

      <div style={{ overflowX: "auto", overflowY: "hidden" }}>
        <div className="news-scroll">
          {[{}, {}, {}, {}, {}, {}].map((item, index) => (
            <IonCard key={index} style={{ width: "240px" }}>
              <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/card-media.png" />
              <IonCardHeader>
                <IonCardSubtitle>
                  Here's a small text description for the card content. Nothing more, nothing less.
                </IonCardSubtitle>
              </IonCardHeader>

              <IonCardContent>May 1, 2024</IonCardContent>
            </IonCard>
          ))}
        </div>
      </div>
      <div></div>
    </div>
  );
}

export default NewsList;
