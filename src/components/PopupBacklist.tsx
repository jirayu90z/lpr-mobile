import { IonButton, IonText, useIonLoading, IonRow, IonCol } from "@ionic/react";
// import noplate from "../images/noplate.jpg";
import _ from "lodash";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";

import { getBlacklistDetail } from "../apis/alldata";
import { getAlertType } from "../apis/checkbacklist";
import { dateFormat } from "../utils/format";
import { colorCarSearchOpts, typePlateOpts, typeCarOpts } from "../utils/masterData";

import PlateResult from "./PlateResult2";

function PopupBlacklist({ id }: any): any {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [present, dismiss] = useIonLoading();

  useEffect(() => {
    if (id) {
      present({ message: "กำลังโหลด..." });
      // setLoading(true);
      getBlacklistDetail(id)
        .then((res) => {
          if (res.status === 200) {
            console.log(res.data);
            if (res.data.length > 0) setData(res.data[0]);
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

  function convertField(array: any[], val: string) {
    const f = _.find(array, (a) => a.value.includes(val));

    return f ? f.label : val;
  }

  return (
    <div className="col-12 md:col-6 md:col-offset-3">
      {loading ? (
        <div style={{ textAlign: "center" }}> </div>
      ) : (
        <div className="grid">
          <div className="col-12 ">
            <IonText color="danger">
              <h1 className="text-center" style={{ fontSize: "2em" }}>
                รายละเอียดข้อมูลรถ
              </h1>
            </IonText>

            <div className="text-center">
              <img
                src={data.image_car ? `data:image/jpeg;base64,${data.image_car}` : ""}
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
                    <td>
                      <b>บันทึกล่าสุด</b>
                    </td>
                    <td>{dateFormat(data.lastupdate) || ""}</td>
                  </tr>
                  <tr>
                    <td width={"30%"}>
                      <b>ทะเบียนรถ</b>
                    </td>
                    <td>
                      <PlateResult plate={data.plate_number} province={data.province_organization || ""} color={convertField(typePlateOpts, data.platetype || "")} />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <b>ประเภทรถเฝ้าระวัง</b>
                    </td>
                    <td>{getAlertType(data.blacklisttype || "")}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>ประเภทป้าย</b>
                    </td>
                    <td>{convertField(typePlateOpts, data.platetype || "")}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>ประเภทรถ</b>
                    </td>
                    <td>{convertField(typeCarOpts, data.cartype || "")}</td>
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
                    <td>{convertField(colorCarSearchOpts, data.carcolor || "")}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>เจ้าของเรื่อง</b>
                    </td>
                    <td>{data.owner || ""}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>รายละเอียดคดี</b>
                    </td>
                    <td>{data.owner_address_and_detail || ""}</td>
                  </tr>
                  <tr>
                    <td>
                      <b>แผนเผชิญเหตุ</b>
                    </td>
                    <td>{data.remark || ""}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* <div style={{ padding: ".5em .5em 3em .5em", position: "sticky", bottom: 0, background: "white" }}>
            <IonButton size="large" expand="block" fill="solid" color="secondary" className="ion-text-start" type="button" href={"https://www.google.com/maps/dir/?api=1&destination=" + (data.uid ?? data.site_name)} target="_blank">
              ไปยังนำทาง
            </IonButton>
          </div> */}
          </div>
        </div>
      )}
    </div>
  );
}

PopupBlacklist.propTypes = {
  id: PropTypes.any,
};

export default PopupBlacklist;
