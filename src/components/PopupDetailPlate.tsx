import { IonButton, IonText, useIonLoading, IonRow, IonCol } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";

import { getTransactDetail } from "../apis/alldata";
import { speakThaiSpace, textToSpeech } from "../apis/notification";
import nocar from "../images/loadcar.jpg";
import noplate from "../images/noplate.jpg";
import { dateFormat } from "../utils/format";

import PlateResult from "./PlateResult2";

function PopupDetailPlate({ id }: any):any {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [present, dismiss] = useIonLoading();

  useEffect(() => {
    if (id) {
      //setLoading(true);
      present({ message: "กำลังโหลด..." });
      getTransactDetail(id)
        .then((res) => {
          if (res.status === 200) {
            console.log(res.data);
            if (res.data.length > 0) {
              setData(res.data[0]);
              if (res.data[0].plate_number !== "ไม่ทราบป้ายทะเบียนรถ") textToSpeech(speakThaiSpace(res.data[0].plate_number) + "  " + res.data[0].province_organization);
            }
          }
        })
        .finally(() => {
          setLoading(false);
          setTimeout(() => {
            dismiss();
          }, 150);
        });
    }

    return () => {};
  }, [id]);

  return (
    <div className="col-12 md:col-6 md:col-offset-3">
      {loading ? (
        <div style={{ textAlign: "center" }}> </div>
      ) : (
        <div className="grid">
          <div className="col-12 ">
            <IonText color="primary">
              <h1 className="text-center" style={{ fontSize: "1.8em" }}>
                รายละเอียดรถที่ตรวจพบ
              </h1>
            </IonText>

            <div className="text-center">
              <img
                src={data.image_plate ? `${data.image_plate}` : data.plate_number === "ไม่ทราบป้ายทะเบียนรถ" ? "/img/loadplate.jpg" : "/img/loadcar.jpg"}
                style={{ maxWidth: "240px" }}
                onError={({ currentTarget }) => {
                  currentTarget.onerror = null; // prevents looping
                  currentTarget.src = "/img/loadcar.jpg";
                }}
              />
              <br />
              <img
                src={data.image_car ? `${data.image_car}` : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="}
                style={{ maxHeight: "200px" }}
                onError={({ currentTarget }) => {
                  currentTarget.onerror = null; // prevents looping
                  currentTarget.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
                }}
              />
            </div>
            <div style={{ padding: "0 1em" }}>
              <table id="dashboard_table" className="dashboard_table" width="100%">
                <tbody>
                  <tr>
                    <td width={"30%"}>
                      <b>ทะเบียนรถ</b>
                    </td>
                    <td>
                      <PlateResult plate={data.plate_number} province={data.province_organization || ""} color={data.platetype || ""} />
                    </td>
                  </tr>
                  {/* <tr>
                    <td>
                      <b>จังหวัด</b>
                    </td>
                    <td>{data.province_organization || ""}</td>
                  </tr> */}
                  <tr>
                    <td>
                      <b>ประเภทป้าย</b>
                    </td>
                    <td>{data.platetype || ""}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>ประเภทรถ</b>
                    </td>
                    <td>{data.cartype || ""}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>ยี่ห้อรถ</b>
                    </td>
                    <td>{data.carbrand || ""}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>สีรถ</b>
                    </td>
                    <td>{data.carcolor || ""}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>จุดที่พบ</b>
                    </td>
                    <td>{data.site_name || data.uid || ""}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>วันที่-เวลา</b>
                    </td>
                    <td>{dateFormat(data.timestamp) || ""}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ padding: ".5em .5em 2.5em .5em", position: "sticky", bottom: 0, background: "white" }}>
              <IonButton size="large" expand="block" fill="solid" color="secondary" className="ion-text-start" type="button" href={"https://www.google.com/maps/dir/?api=1&destination=" + (data.uid ?? data.site_name)} target="_blank">
                ไปยังนำทาง
              </IonButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

PopupDetailPlate.propTypes = {
  id: PropTypes.any,
};

export default PopupDetailPlate;
