import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonMenu, IonButtons, IonButton, useIonLoading, IonBackButton, IonText, IonModal, IonIcon, IonRow, IonCol, IonFooter, useIonToast } from "@ionic/react";

import { useEffect, useState, useRef } from "react";
import { getTransactBySearch } from "../apis/alldata";
import _ from "lodash";

import FormSearchFound from "../components/FormSearchFound";
import { dateFormatSpace } from "../utils/format";
import { Card } from "primereact/card";
import PopupDetailPlate from "../components/PopupDetailPlate";
import { arrowBack } from "ionicons/icons";
import { getSiteFromIP } from "../apis/masterdata";

var paramsInput: any = {};

const SearchTransactPage: React.FC = () => {
  const [blacklistData, setBlacklistData] = useState<any>([]);
  const [present, dismiss] = useIonLoading();
  const [presentToast] = useIonToast();

  const [page, setPage] = useState(1);
  const [isEnd, setEnd] = useState(false);

  const [isDetail, setDetail] = useState(false);
  const [detailId, setDetailId] = useState<any>(null);

  const [totalCount, setTotalCount] = useState<number>(0);

  const contentRef = useRef<any>(null);

  useEffect(() => {
    return () => {};
  }, []);

  function getApiSearch(value: any, appended: boolean) {
    present({ message: "กำลังค้นหา..." });
    getTransactBySearch(value)
      .then((res: any) => {
        if (res.status === 200) {
          console.log(res.data);
          const data = res.data;

          const result = _.filter(data, (d: any) => typeof d === "object");

          if (result.length === 0) presentToast({"color":"warning", message: "ไม่พบข้อมูลที่ค้นหา", duration: 5000});
          if (result.length < 20) setEnd(true);
          if (appended) setBlacklistData([...blacklistData, ...result]);
          else {
            setBlacklistData(result);
            if (result.length > 0) contentRef.current.scrollToPoint(0, 700, 500);
          }

          const count = _.filter(data, (d: any) => typeof d !== "object");
          setTotalCount(count[0] || 0);
        }
      })
      .finally(() => {
        setTimeout(() => {
          dismiss();
        }, 150);
      });
  }

  const onSearch = (data: any) => {
    console.log(data);
    setBlacklistData([]);
    setPage(1);
    setEnd(false);
    data.province = data.province === "[ทั้งหมด]" ? "" : data.province;
    data.plateType = typeof data.plateType === "string" ? data.plateType : data.plateType.value;
    data.carType = typeof data.carType === "string" ? data.carType : data.carType.value;
    data.carBrand = data.carBrand === "[ทั้งหมด]" ? "" : data.carBrand;
    data.carColor = typeof data.carColor === "string" ? data.carColor : data.carColor.value;
    data.dateFrom = data.dateFrom || "";
    data.dateTo = data.dateTo || "";
    data.checkpoint = data.checkpoint || "";
    paramsInput = data;
    getApiSearch(data, false);
  };

  const onNextPage = (page: number) => {
    setPage(page);
    paramsInput.offset = (page - 1) * 20;
    getApiSearch(paramsInput, true);
  };

  function showDetail(id: number | string) {
    setDetailId(id);
    setDetail(true);
  }
  return (
    <>
      {/* <IonMenu side="end" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>เมนูหลัก</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <MenuContainer />
        </IonContent>
      </IonMenu> */}
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar color="tertiary">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/main"></IonBackButton>
            </IonButtons>
            <IonTitle className="ion-text-center">ข้อมูลรถที่ตรวจพบ</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen className="white-bg" ref={contentRef}>
          <IonHeader collapse="condense">
            <IonToolbar>
              <IonTitle size="large">ข้อมูลรถที่ตรวจพบ</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonRow>
            <IonCol size="12" sizeLg="4">
              <FormSearchFound onSubmitSearch={onSearch} />
            </IonCol>
            <IonCol size="12" sizeLg="8">
              {blacklistData.length > 0 && (
                <Card style={{ margin: ".75em" }}>
                  <div style={{ fontWeight: "bold", marginBottom: "10px" }}>จำนวนรายการทั้งหมด: {(totalCount ?? 0).toLocaleString("th")}</div>
                  <div style={{ fontSize: "0.8rem", overflow: "auto", position: "relative", height: "80vh" }}>
                    <table id="transaction_table_search" className="dashboard_table" style={{ width: "100%", minWidth: "700px" }}>
                      <thead className="sticky-top">
                        <tr>
                          <th>วันที่-เวลา</th>
                          <th>ทะเบียนรถ</th>
                          <th>ประเภทป้าย</th>
                          <th>ประเภทรถ</th>
                          {/* <th>ยี่ห้อรถ</th> */}
                          <th>จุดที่พบ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blacklistData.map((data: any, i: number) => (
                          <tr key={i}>
                            <td>
                              <IonText color="primary" style={{ fontWeight: "bold" }} onClick={() => showDetail(data._id)}>
                                {dateFormatSpace(data.timestamp, "date")}<br/>{dateFormatSpace(data.timestamp, "time")}
                              </IonText>
                            </td>
                            <td style={{ fontWeight: "bold" }}>{data.plate_number}<br/>{data.province_organization}</td>
                            <td>{data.platetype}</td>
                            <td>{data.cartype}</td>
                            {/* <td>{data.carbrand}</td> */}
                            <td>{getSiteFromIP(data.ipaddress)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {blacklistData.length > 0 && !isEnd && (
                    <div className="ion-text-center">
                      <IonButton
                        fill="outline"
                        type="button"
                        onClick={() => {
                          onNextPage(page + 1);
                        }}
                      >
                        ดูเพิ่มเติม...
                      </IonButton>
                    </div>
                  )}
                </Card>
              )}
            </IonCol>
          </IonRow>

          {/* {_.chunk(blacklistData, 2).map((arr) => (
            <IonRow>
              {_.map(arr, (a:any) => (
                <IonCol sizeXs="6">
                  <IonCard>
                    <IonCardContent><PlateResult plate={a.plate_number} province={a.province_organization}/></IonCardContent>
                  </IonCard>
                </IonCol>
              ))}
            </IonRow>
          ))} */}
          <IonModal isOpen={isDetail} backdropDismiss={false} className="fullscreen">
            <IonHeader>
              <IonToolbar color={"tertiary"}>
                <IonButtons slot="start" onClick={() => setDetail(false)}>
                  <IonButton>
                    <IonIcon slot="start" icon={arrowBack}></IonIcon>
                    ย้อนกลับ
                  </IonButton>
                </IonButtons>
              </IonToolbar>
            </IonHeader>
            <IonContent fullscreen className="white-bg">
              <PopupDetailPlate id={detailId} />
            </IonContent>
            <IonFooter></IonFooter>
          </IonModal>
        </IonContent>
      </IonPage>
    </>
  );
};

export default SearchTransactPage;
