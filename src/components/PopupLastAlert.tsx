import { IonText, useIonLoading, IonRow, IonCol } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { getAlertType, getLastAlertDetailById } from "../apis/checkbacklist";
import { dateFormat } from "../utils/format";
import { IonButton } from "@ionic/react";
import { speakThaiSpace, textToSpeech } from "../apis/notification";
import PlateResult from "./PlateResult2";

function PopupLastAlert({ id }: any) {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [present, dismiss] = useIonLoading();
  useEffect(() => {
    if (id) {
      setLoading(true);
      present({ message: "กำลังโหลด..." });
      getLastAlertDetailById(id)
        .then((res) => {
          if (res.status === 200) {
            // console.log(res.data);
            if (res.data.length > 0) {
              setData(res.data[0])
              textToSpeech(`รถ${getAlertType(res.data[0].b_type)}` + speakThaiSpace(res.data[0].t_plate_num) + "  " + res.data[0].t_province)
            };
          }
        })
        .finally(() => {
          setLoading(false);
          setTimeout(() => {
            dismiss();
          }, 150);
          // setTimeout(() => {
          //   dismiss();
          // }, 100);
        });
    }

    return () => { };
  }, [id]);

  return loading ? (
    <div></div>
  ) : (
    <div>
      <IonText color="danger">
        <h1 className="blink text-center" style={{ fontSize: "3em" }}>
          พบรถต้องสงสัย
        </h1>
      </IonText>

      <IonRow>
        <IonCol size="12" sizeMd="6">
          <IonText color="primary">
            <h4 className="text-center">รถที่ตรวจพบ</h4>
          </IonText>

          <div className="text-center" style={{ minHeight: "260px" }}>
            <img src={data.t_image_plate ? `data:image/jpeg;base64,${data.t_image_plate}` : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="} style={{ maxWidth: "200px" }} />
            <br />
            <img
              src={data.t_image_car ? `data:image/jpeg;base64,${data.t_image_car}` : "/img/loadplate.jpg"}
              style={{ maxHeight: "160px" }}
              onError={({ currentTarget }) => {
                currentTarget.onerror = null; // prevents looping
                currentTarget.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
              }}
            />
          </div>
          <div style={{ padding: "1em" }}>
            <table id="dashboard_table" className="dashboard_table" width="100%">
              <tbody>
                <tr>
                  <td width={"30%"}>
                    <b>ทะเบียนรถ</b>
                  </td>
                  <td>
                    <PlateResult plate={data.t_plate_num || ""} province={data.t_province || ""} color={data.t_platetype || ""} />
                    {/* {data.t_plate_num || ""} */}
                  </td>
                </tr>
                {/* <tr>
                  <td>
                    <b>จังหวัด</b>
                  </td>
                  <td>{data.t_province || ""}</td>
                </tr> */}
                <tr>
                  <td>
                    <b>ประเภทป้าย</b>
                  </td>
                  <td>{data.t_platetype || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>ประเภทรถ</b>
                  </td>
                  <td>{data.t_cartype || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>ยี่ห้อรถ</b>
                  </td>
                  <td>{data.t_carbrand || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>สีรถ</b>
                  </td>
                  <td>{data.t_carcolor || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>จุดที่พบ</b>
                  </td>
                  <td>{data.site_name || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>วันที่-เวลา</b>
                  </td>
                  <td>{dateFormat(data.t_timestamp) || ""}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </IonCol>
        <IonCol size="12" sizeMd="6">
          <IonText color="primary">
            <h4 className="text-center">{getAlertType(data.b_type)}</h4>
          </IonText>
          <div className="text-center" style={{ minHeight: "260px", width: "100%" }}>
            <img src={`data:image/jpeg;base64,${data.b_image_car || ""}`} style={{ height: "160px" }} />
          </div>
          <div style={{ padding: "1em" }}>
            <table id="dashboard_table" className="dashboard_table" width="100%">
              <tbody>
                <tr>
                  <td width={"30%"}>
                    <b>ทะเบียนรถ</b>
                  </td>
                  <td>
                    <PlateResult plate={data.b_plate_num || ""} province={data.b_province || ""} color={data.b_platetype || ""} />
                    {/* {data.b_plate_num || ""} */}
                    </td>
                </tr>
                {/* <tr>
                  <td>
                    <b>จังหวัด</b>
                  </td>
                  <td>{data.b_province || ""}</td>
                </tr> */}
                <tr>
                  <td>
                    <b>ประเภทป้าย</b>
                  </td>
                  <td>{data.b_platetype || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>ประเภทรถ</b>
                  </td>
                  <td>{data.b_cartype || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>ยี่ห้อรถ</b>
                  </td>
                  <td>{data.b_carbrand || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>สีรถ</b>
                  </td>
                  <td>{data.b_carcolor || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>เจ้าของเรื่อง</b>
                  </td>
                  <td>{data.b_owner || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>รายละเอียดคดี</b>
                  </td>
                  <td>{data.b_detail || ""}</td>
                </tr>
                <tr>
                  <td>
                    <b>แผนเผชิญเหตุ</b>
                  </td>
                  <td>{data.b_remark || ""}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </IonCol>
      </IonRow>

      {/* <hr style={{ borderBottom: "1px solid #ccc" }} /> */}

      <div style={{ padding: ".5em .5em 3em .5em", position: "sticky", bottom: 0, background: "white" }}>
        <IonButton size="large" expand="block" fill="solid" color="secondary" className="ion-text-start" type="button" href={"https://www.google.com/maps/dir/?api=1&destination=" + data.t_latlong} target="_blank">
          ไปยังนำทาง
        </IonButton>
      </div>
    </div>
  );
}

PopupLastAlert.propTypes = {
  id: PropTypes.any,
};

export default PopupLastAlert;
