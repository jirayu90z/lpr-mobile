import React from "react";
import PropTypes from "prop-types";
import { IonCard, IonItem, IonLabel, IonText, IonThumbnail } from "@ionic/react";

function ListData(props: any) {
  return (
    <IonCard style={{ borderRadius: "1em" }}>
      <IonItem>
        <IonThumbnail slot="start">
          <img
            alt="Silhouette of mountains"
            src="https://ionicframework.com/docs/img/demos/thumbnail.svg"
            style={{ borderRadius: "50%" }}
          />
        </IonThumbnail>
        <IonLabel>
          <div className="font-bold">Title Data</div>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry...{" "}
            <IonText color="secondary" className="font-bold">More</IonText>
          </p>
        </IonLabel>
      </IonItem>
    </IonCard>
  );
}

ListData.propTypes = {
  image: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  link: PropTypes.string,
};

export default ListData;
