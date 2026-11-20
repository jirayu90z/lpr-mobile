import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonText, useIonToast, isPlatform, IonBackButton, IonToast, IonFooter, useIonLoading, IonButton } from "@ionic/react";

import { useEffect, useRef, useState } from "react";
import _ from "lodash";

import { predictPlate, submitPlate } from "../apis/recognize";
import { getBlacklistBySearch, getBlacklistDetail, saveBlacklist } from "../apis/alldata";
import "../css/Recognize.css";

import { Message } from "primereact/message";
import TabMenu from "../components/TabMenu";
import FormManualFound from "../components/FormManualFound";
import IconHeader from "../components/IconHeader";
import { sendPushNotificationAlert } from "../apis/notification";
import moment from "moment";

let geoWatch: any = null;

const NewsPage: React.FC = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [isLoad, setIsLoad] = useState(false);
  const [isResult, setIsResult] = useState(false);
  const [isError, setIsError] = useState(false);

  const [isSubmit, setIsSubmit] = useState(false);

  const [imgPath, setImgPath] = useState("");

  const [plateNo, setPlateNo] = useState("");
  const [plateProvince, setPlateProvince] = useState("");

  const [editPlateNo, setEditPlateNo] = useState("");
  const [editPlateProvince, setEditPlateProvince] = useState<any>({});
  const [imgPlate, setImgPlate] = useState("");

  const [geoLat, setGeoLat] = useState(0);
  const [geoLong, setGeoLong] = useState(0);

  const [bdata, setBdata] = useState("");

  const [blacklistColorStatus, setblacklistColorStatus] = useState("success");
  const [blacklistMessage, setblacklistMessage] = useState("");

  const [present] = useIonToast();

  const [blacklistDetail, setBlacklistDetail] = useState<any>({});
  const [isBlacklist, setIsBlacklist] = useState(false);
  const [imgBlacklist, setImgBlacklist] = useState("");

  const [presentLoad, dismissLoad] = useIonLoading();

  const presentToast = (message: string, type: string) => {
    present({
      message,
      duration: 3500,
      position: "bottom",
      color: type,
      positionAnchor: "main-footer",
    });
  };

  useEffect(() => {}, []);

  // function displayPlate(d: any) {
  //   setImgPath(d.drawed_img);
  //   setPlateNo(d.predict);
  //   setPlateProvince(d.province);
  // }

  // function editPlate() {
  //   setEditPlateNo(plateNo);
  //   const f = recogProvince.find((recogProvince) => recogProvince.PROVINCE_NAME === plateProvince);
  //   setEditPlateProvince(f || {});
  //   setIsEdit(true);
  // }

  // function cancelEditPlate() {
  //   setIsEdit(false);
  // }

  // function getApiPredictImage(image: string) {
  //   setIsError(false);
  //   setIsResult(false);
  //   setIsEdit(false);
  //   setIsLoad(true);
  //   setEditPlateNo("");
  //   setEditPlateProvince({});
  //   if (!_.isEmpty(image)) {
  //     predictPlate(image, geoLat, geoLong)
  //       .then((res: any) => {
  //         if (res.status === 200) {
  //           console.log(res.data);
  //           const d = res.data;
  //           findBlackList(d.predict, d.province).then((res) => {
  //             console.log(res);
  //             setBdata(JSON.stringify(res.data));
  //             if (res.data.length > 0) {
  //               setblacklistColorStatus("danger");
  //               setblacklistMessage("พบฐานข้อมูลรถต้องสงสัย");
  //             } else {
  //               setblacklistColorStatus("success");
  //               setblacklistMessage("ไม่พบฐานข้อมูลรถต้องสงสัย");
  //             }
  //           });
  //           if (typeof d === "object") {
  //             displayPlate(d);
  //             setIsResult(true);
  //           } else {
  //             setIsError(true);
  //           }
  //         }
  //       })
  //       .catch(() => {
  //         setIsError(true);
  //         // editPlate();
  //       })
  //       .finally(() => {
  //         setIsLoad(false);
  //       });
  //   }
  // }

  // function onSubmitPlate() {
  //   if (editPlateNo === "" || _.isEmpty(editPlateProvince)) {
  //     presentToast("ระบุทะเบียนรถและจังหวัด", "warning");
  //   } else {
  //     const params: any = {
  //       imgPath,
  //       plateNo: isEdit ? editPlateNo : plateNo,
  //       plateProvince: isEdit ? editPlateProvince["PROVINCE_NAME"] : plateProvince,
  //     };
  //     submitPlate(params)
  //       .then((res: any) => {
  //         if (res.status === 200) {
  //           const d = res.data;
  //           presentToast("บันทึกสำเร็จ", "success");
  //         }
  //       })
  //       .catch(() => {
  //         presentToast("บันทึกไม่สำเร็จ", "danger");
  //       })
  //       .finally(() => {});
  //   }
  // }

  async function findBlackListDetail(id: any) {
    return getBlacklistDetail(id);
  }

  async function findBlackList(plateNo: string, province: string, params: any) {
    getBlacklistBySearch({
      plateNo,
      province,
      blacklistType: "",
      plateType: "",
      carType: "",
      carBrand: "",
      carColor: "",
      owner: "",
      address: "",
      remark: "",
    }).then((res: any) => {
      console.log(res);

      if (res.data.length > 0) {
        setblacklistColorStatus("danger");
        setblacklistMessage("พบฐานข้อมูลรถต้องสงสัย");
        setIsBlacklist(true);
        setBlacklistDetail(res.data[0]);

        findBlackListDetail(res.data[0].id).then((res) => {
          console.log(res);
          if (res.data.length > 0) {
            const dateNow = moment().format("DD/MM/YYYY HH:mm:ss");
            sendPushNotificationAlert("บันทึกพบรถต้องสงสัย", "ทะเบียนรถ " + res.data[0].plate_number + " " + res.data[0].province_organization + " - " + dateNow, res.data[0].image_car);
            setImgBlacklist(`data:image/jpeg;base64,${res.data[0].image_car}`);
          }
        });
      } else {
        setblacklistColorStatus("success");
        setblacklistMessage("ไม่พบฐานข้อมูลรถต้องสงสัย");

        saveBlacklist(params);
      }

      setIsSubmit(true);

      
    });
  }

  function insertTransaction(input: any) {
    setIsSubmit(false);
    setIsBlacklist(false);
    setImgBlacklist("");
    setBlacklistDetail({});

    const base64noImgBlacklist =
  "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";

    // console.log([input]);
    const params: any = {
      ...input,
      image: input.image ? input.image.split(",")[1] : base64noImgBlacklist,
      // imgPath: "",
    };

    findBlackList(input.plateNo, input.province, params);

    // presentLoad({ message: "กำลังบันทึก..." });

    // submitPlate(params)
    //   .then((res: any) => {
    //     if (res.status >= 200) {
    //       // const d = res.data;
    //       presentToast("บันทึกสำเร็จ", "success");

    //       findBlackList(input.plateNo, input.province);
    //     }
    //   })
    //   .catch((err) => {
    //     presentToast("บันทึกไม่สำเร็จ : " + err.toString(), "danger");
    //   })
    //   .finally(() => {
    //     setTimeout(() => {
    //       dismissLoad();
    //     }, 50);
    //   });
  }

  // setIsTOpen(true);

  // const onClickImportCamera = async () => {
  //   const image = await Camera.getPhoto({
  //     quality: 99,
  //     allowEditing: false,
  //     resultType: CameraResultType.DataUrl,
  //     source: CameraSource.Camera,
  //   });
  //   // image.webPath will contain a path that can be set as an image src.
  //   // You can access the original file using image.path, which can be
  //   // passed to the Filesystem API to read the raw data of the image,
  //   // if desired (or pass resultType: CameraResultType.Base64 to getPhoto)
  //   const imageUrl = image.dataUrl || "";
  //   setImgPlate(imageUrl);
  //   getApiPredictImage(imageUrl);
  //   transformComponentRef.current?.resetTransform();
  //   // Can be set to the src of an image now
  // };

  // const onClickImportPhoto = async () => {
  //   const image = await Camera.getPhoto({
  //     quality: 99,
  //     allowEditing: false,
  //     resultType: CameraResultType.DataUrl,
  //     source: CameraSource.Photos,
  //   });
  //   // image.webPath will contain a path that can be set as an image src.
  //   // You can access the original file using image.path, which can be
  //   // passed to the Filesystem API to read the raw data of the image,
  //   // if desired (or pass resultType: CameraResultType.Base64 to getPhoto)
  //   const imageUrl = image.dataUrl || "";
  //   setImgPlate(imageUrl);
  //   getApiPredictImage(imageUrl);
  //   transformComponentRef.current?.resetTransform();
  //   // Can be set to the src of an image now
  //   // setShowModal(true);
  // };

  return (
    <>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar className="title-bar">
            <IconHeader />
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen id="form-news">
          <div className="grid">
            <div className="col-12 md:col-6 md:col-offset-3">
              <div className="sticky-top" style={{ zIndex: 99, background: "white", textAlign: "center" }}>
                <h1 style={{ padding: "10px" }}>บันทึกข้อมูลรถต้องสงสัย</h1>
              </div>
              <div>{<FormManualFound onSubmitForm={insertTransaction} />}</div>

              {isSubmit && (
                <>
                  <Message severity="info" text="ข้อมูลการเฝ้าระวัง" className=" w-full justify-content-start" style={{ padding: "5px", fontWeight: "bold" }} />
                  <div className="flex justify-content-center flex-wrap">
                    <div className="flex align-items-center justify-content-center ">
                      <IonText color={blacklistColorStatus}>
                        <h2 className="font-bold">{blacklistMessage}</h2>
                      </IonText>
                    </div>
                  </div>

                  {isBlacklist && (
                    <>
                      <div className="p-2 text-center">
                        <img
                          src={imgBlacklist}
                          style={{ height: "240px" }}
                          onError={({ currentTarget }) => {
                            currentTarget.onerror = null; // prevents looping
                            currentTarget.src = "/img/loadplate.jpg";
                          }}
                        ></img>
                      </div>

                      <div className="p-2 text-left">
                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>ทะเบียนรถ</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.plate_number || ""}</div>
                        </div>

                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>จังหวัด</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.province_organization || ""}</div>
                        </div>

                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>ประเภทป้าย</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.platetype || ""}</div>
                        </div>

                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>ประเภทรถ</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.cartype || ""}</div>
                        </div>

                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>ยี่ห้อรถ</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.carbrand || ""}</div>
                        </div>

                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>สีรถ</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.carcolor || ""}</div>
                        </div>

                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>เจ้าของเรื่อง</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.owner || ""}</div>
                        </div>

                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>รายละเอียดคดี</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.owner_address_and_detail || ""}</div>
                        </div>

                        <div className="grid">
                          <div className="col-4 col-offset-1">
                            <b>หมายเหตุ</b> :
                          </div>
                          <div className="col-7">{blacklistDetail.remark || ""}</div>
                        </div>
                      </div>

                      {/* <IonButton size="large" expand="block" fill="solid" color="success" className="m-3" type="button">
                        เปลี่ยนแปลงข้อมูล
                      </IonButton> */}
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </IonContent>
        <IonFooter id="main-footer">
          <TabMenu />
        </IonFooter>
      </IonPage>
    </>
  );
};

export default NewsPage;
