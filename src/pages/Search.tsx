import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonMenu, IonButtons, IonMenuButton, IonItem, IonSelect, IonSelectOption, IonInput, IonButton, IonCol, IonRow, IonCard, IonCardContent, useIonLoading, IonBackButton, IonText, IonModal, IonIcon, IonFooter, useIonToast } from "@ionic/react";
import { arrowBack } from "ionicons/icons";

import { useEffect, useRef, useState } from "react";
import { getBlacklistBySearch } from "../apis/alldata";
import _ from "lodash";
import FormSearchCar from "../components/FormSearchCar";
import { Card } from "primereact/card";
import { getAlertType } from "../apis/checkbacklist";
import PopupBlacklist from "../components/PopupBacklist";
import { dateFormat } from "../utils/format";

const SearchPage: React.FC = () => {
  const [blacklistData, setBlacklistData] = useState<any>([]);
  const [present, dismiss] = useIonLoading();
  const [presentToast] = useIonToast();

  const [isDetail, setDetail] = useState(false);
  const [detailId, setDetailId] = useState<any>(null);

  const [totalCount, setTotalCount] = useState<number>(0);
  const contentRef = useRef<any>(null);

  useEffect(() => {
    return () => { };
  }, []);

  function getApiBlacklist(value: any) {
    present({ message: "กำลังค้นหา..." });
    getBlacklistBySearch(value)
      .then((res: any) => {
        if (res.status === 200) {
          console.log(res.data);
          const data = res.data;

          const blacklistResult = _.filter(data, (d: any) => typeof d === "object");
          setBlacklistData(blacklistResult);
          setTotalCount(blacklistResult.length)

          if (blacklistResult.length === 0) presentToast({"color":"warning", message: "ไม่พบข้อมูลที่ค้นหา", duration: 5000});

          if (blacklistResult.length >= 1) contentRef.current.scrollToPoint(0, 900, 500);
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
    data.blacklistType = typeof data.blacklistType === "string" ? data.blacklistType : data.blacklistType.value;
    data.province = data.province === "[ทั้งหมด]" ? "" : data.province;
    data.plateType = typeof data.plateType === "string" ? data.plateType : data.plateType.value;
    data.carType = typeof data.carType === "string" ? data.carType : data.carType.value;
    data.carBrand = data.carBrand === "[ทั้งหมด]" ? "" : data.carBrand;
    data.carColor = typeof data.carColor === "string" ? data.carColor : data.carColor.value;
    getApiBlacklist(data);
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
            <IonTitle className="ion-text-center">ข้อมูลรถ</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen ref={contentRef} className="white-bg">
          <IonHeader collapse="condense">
            <IonToolbar>
              <IonTitle size="large">ข้อมูลรถ</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonRow>
            <IonCol size="12" sizeLg="4">
              <FormSearchCar onSubmitSearch={onSearch} />
            </IonCol>
            <IonCol size="12" sizeLg="8">
              {blacklistData.length > 0 && (
                <Card style={{ margin: ".75em" }}>
                  <div style={{ fontWeight: "bold", marginBottom: "10px" }}>จำนวนรายการทั้งหมด: {(totalCount ?? 0).toLocaleString("th")}</div>
                  <div style={{ fontSize: "0.8rem", overflow: "auto", position: "relative", height: "85vh" }}>
                    <table id="dashboard_table_search" className="dashboard_table" width="100%">
                      <thead className="sticky-top">
                        <tr>
                          <th>ทะเบียนรถ</th>
                          <th>การเฝ้าระวัง</th>
                          <th>ยี่ห้อรถ</th>
                          <th>เจ้าของเรื่อง</th>
                          <th>บันทึกล่าสุด</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blacklistData.map((data: any, i: number) => (
                          <tr key={i}>
                            <td>
                              <IonText color="primary" style={{ fontWeight: "bold" }} onClick={() => showDetail(data.id)}>{data.plate_number}<br/>{data.province_organization}</IonText>
                            </td>
                            <td>{getAlertType(data.blacklisttype)}</td>
                            <td>{data.carbrand}</td>
                            <td>{data.owner}</td>
                            <td>{dateFormat(data.lastupdate)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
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
              <PopupBlacklist id={detailId} />
            </IonContent>
            <IonFooter></IonFooter>
          </IonModal>
        </IonContent>
      </IonPage>
    </>
  );
};

export default SearchPage;
