
import { Geolocation } from "@capacitor/geolocation";
import type { PickFilesResult } from "@capawesome/capacitor-file-picker";
import { FilePicker } from "@capawesome/capacitor-file-picker";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton, IonIcon, IonCol, IonGrid, IonRow, IonSpinner, IonText, useIonToast, isPlatform, IonBackButton, IonFooter, IonModal } from "@ionic/react";
import { folder, camera, checkmarkCircle, create, closeCircle, arrowBack } from "ionicons/icons";
import _ from "lodash";
import { Dropdown } from "primereact/dropdown";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { Message } from "primereact/message";
import { useEffect, useRef, useState } from "react";
import type { ReactZoomPanPinchRef } from "react-zoom-pan-pinch";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

import { getBlacklistBySearch, getBlacklistDetail } from "../apis/alldata";
import { allowCamera, allowGeolocation } from "../apis/permissions";
import { addExifLocation, getGeoPhoto, predictPlate, submitPlate } from "../apis/recognize";
import { translatecarbrand, translatecarcolor, translatecartype, translateplatenum, translateplatetype, translateprovince } from "../apis/translatedbvalue";
import CameraGuide from "../components/CameraGuide";
import CameraView from "../components/CameraView";
import "../css/Recognize.css";
import IconHeader from "../components/IconHeader";
import MapMini from "../components/MapMini";
import PlateResult from "../components/PlateResult";
import TabMenu from "../components/TabMenu";
import { recogProvince } from "../utils/masterData";

let geoWatch: any = null;
let geoLat: number = 0;
let geoLon: number = 0;
let isGeo: boolean = false;

const RecognizePage: React.FC = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [isLoad, setIsLoad] = useState(false);
  const [isResult, setIsResult] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isBlacklist, setIsBlacklist] = useState(false);
  const [isGuide, setIsGuide] = useState(true);

  const [imgPath, setImgPath] = useState("");

  const [plateNo, setPlateNo] = useState("");
  const [plateProvince, setPlateProvince] = useState("");
  const [plateDetail, setPlateDetail] = useState<any>({});
  const [blacklistDetail, setBlacklistDetail] = useState<any>({});

  const [imgBlacklist, setImgBlacklist] = useState("");

  const [editPlateNo, setEditPlateNo] = useState("");
  const [editPlateProvince, setEditPlateProvince] = useState<any>({});
  const [imgPlate, setImgPlate] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [gpsInfo, setGpsInfo] = useState("");

  const [blacklistColorStatus, setblacklistColorStatus] = useState("success");
  const [blacklistMessage, setblacklistMessage] = useState("");

  const [present] = useIonToast();

  const transformComponentRef = useRef<ReactZoomPanPinchRef | null>(null);

  const [isOpen, setIsOpen] = useState(false);

  const presentToast = (message: string, type: string, time?: number) => {
    present({
      message,
      duration: time ?? 3500,
      position: "bottom",
      color: type,
      positionAnchor: "reg-footer",
    });
  };

  const getGeo = async () => {
    Geolocation.checkPermissions().then(async (res) => {
      if (res.location === "granted" || res.coarseLocation === "granted") {
        if (isPlatform("capacitor")) {
          Geolocation.watchPosition({ enableHighAccuracy: true }, (position) => {
            geoLat = position?.coords.latitude || 0;
            geoLon = position?.coords.longitude || 0;
            if (!isGeo) {
              isGeo = true;
              presentToast("GPS Enabled", "success", 1500);
            }
          }).then((callbackId) => {
            geoWatch = callbackId;
          });
        } else {
          geoWatch = navigator.geolocation.watchPosition((position) => {
            // console.log("watch Position RealTime", position);
            geoLat = position?.coords.latitude || 0;
            geoLon = position?.coords.longitude || 0;
            if (!isGeo) {
              isGeo = true;
              presentToast("GPS Enabled", "success", 1500);
            }
          });
        }
      } else {
        presentToast("Please Allow Geolocation", "warning");
        allowGeolocation();
        setTimeout(() => {
          getGeo();
        }, 15000);
      }
    });
  };

  function displayPlate(d: any) {
    setImgPath(d.drawed_img);
    setPlateNo(d.predict);
    setPlateProvince(d.province);
    setPlateDetail(d);
  }

  function editPlate() {
    setEditPlateNo(plateNo);
    const f = recogProvince.find((recogProvince) => recogProvince.PROVINCE_NAME === plateProvince);
    setEditPlateProvince(f || {});
    setIsEdit(true);
  }

  function cancelEditPlate() {
    setIsEdit(false);
  }

  function getApiPredictImage(image: string, geoLat: string, geoLong: string) {
    setIsGuide(false);
    setIsError(false);
    setIsResult(false);
    setIsEdit(false);
    setIsLoad(true);
    setIsBlacklist(false);
    setEditPlateNo("");
    setEditPlateProvince({});
    setErrorMsg("");
    setImgBlacklist("");
    setBlacklistDetail({});
    if (!_.isEmpty(image)) {
      predictPlate(image, geoLat, geoLong)
        .then((res: any) => {
          if (res.status === 200) {
            console.log(res.data);
            const d = res?.data ?? { info: "Plate Not Found." }; //JSON.parse(res.data.replace(/\'/g,"\""));
            if (!d.info) {
              findBlackList(d.predict.replaceAll(" ", ""), d.province).then((res) => {
                console.log(res);

                if (res.data.length > 0) {
                  setblacklistColorStatus("danger");
                  setblacklistMessage("พบฐานข้อมูลรถต้องสงสัย");
                  setIsBlacklist(true);
                  setBlacklistDetail(res.data[0]);

                  findBlackListDetail(res.data[0].id).then((res) => {
                    console.log(res);
                    if (res.data.length > 0) {
                      setImgBlacklist(`data:image/jpeg;base64,${res.data[0].image_car}`);
                    }
                  });
                } else {
                  setblacklistColorStatus("success");
                  setblacklistMessage("ไม่พบฐานข้อมูลรถต้องสงสัย");
                }
              });
            } else {
              throw new Error(d.info);
            }

            if (typeof d === "object") {
              displayPlate(d);
              setIsResult(true);
            } else {
              setIsError(true);
            }
          }
        })
        .catch((error) => {
          console.warn(error.response);
          const res = error.response?.data ?? "";
          const errMsg = res ? JSON.stringify(res) : error.toString();
          setErrorMsg(errMsg);
          setIsError(true);
          // editPlate();
        })
        .finally(() => {
          setIsLoad(false);
        });
    }
  }

  function onSubmitPlate() {
    if (editPlateNo === "" || _.isEmpty(editPlateProvince)) {
      presentToast("ระบุทะเบียนรถและจังหวัด", "warning");
    } else {
      const params: any = {
        imgPath,
        plateNo: isEdit ? editPlateNo : plateNo,
        plateProvince: isEdit ? editPlateProvince["PROVINCE_NAME"] : plateProvince,
      };
      submitPlate(params)
        .then((res: any) => {
          if (res.status === 200) {
            const d = res.data;
            presentToast("บันทึกสำเร็จ", "success");
          }
        })
        .catch(() => {
          presentToast("บันทึกไม่สำเร็จ", "danger");
        })
        .finally(() => { });
    }
  }

  async function findBlackList(plateNo: string, province: string) {
    return getBlacklistBySearch({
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
    });
  }

  async function findBlackListDetail(id: any) {
    return getBlacklistDetail(id);
  }

  async function pickFileImport(type: string) {

    let getimage: PickFilesResult | any;

    switch (type) {
      case 'android':
        getimage = await FilePicker.pickFiles({
          limit: 1,
          readData: true,
        });
        break;
      case 'ios':
        getimage = await FilePicker.pickImages({
          limit: 1,
          readData: true,
        });
        break;
      default:
        break;
    }

    const image = getimage.files[0];

    if (_.includes(image.mimeType, "image")) {
      let imageUrl = `data:${image.mimeType};base64,${image.data}`;

      if (imageUrl) {
        setImgPlate(imageUrl);
        setGpsInfo("");

        const tags = await getGeoPhoto(imageUrl);
        let getLat;
        let getLong;

        if (tags.GPSLatitude !== 0 && tags.GPSLongitude !== 0) {
          getLat = tags.GPSLatitude;
          getLong = tags.GPSLongitude;
        } else {
          try {
            imageUrl = await addExifLocation(imageUrl, geoLat, geoLon);
          } catch {
            console.warn("Cannot add Exif Location");
          }

          getLat = geoLat ?? 0;
          getLong = geoLon ?? 0;
        }
        setGpsInfo(`${getLat.toString()}, ${getLong.toString()}`);
        getApiPredictImage(imageUrl, getLat.toString(), getLong.toString());

        transformComponentRef.current?.resetTransform();
        // Can be set to the src of an image now
      }
    } else {
      presentToast("Import File with Image Format", "warning");
    }
  }

  const onClickImportCamera = async () => {
    if (isPlatform("capacitor")) {
      allowCamera()
        .then(() => {
          setGpsInfo("");
          setIsOpen(true);
        })
        .catch(() => {
          presentToast("Please Allow Camera Permission", "warning");
        });
    } else {
      // setIsOpen(true);
    }
  };

  const onClickImportPhoto = async () => {
    if (isPlatform("android")) {
      FilePicker.checkPermissions().then(async (per) => {
        // alert(JSON.stringify(per));
        if (per.accessMediaLocation === "granted" || per.readExternalStorage === "granted") {
          pickFileImport('android');
        } else {
          presentToast("Please Allow FilePicker Permissions", "warning");
          FilePicker.requestPermissions({ permissions: ["readExternalStorage", "accessMediaLocation"] }).then((per) => {
            if (per.readExternalStorage === "granted" || per.accessMediaLocation === "granted") onClickImportPhoto();
            else presentToast("Please Allow FilePicker Permissions in Setting", "warning");
          });
        }
      });
    } else if (isPlatform("ios")) {
      pickFileImport('ios');
    } else {
      pickFileImport('android');
    }
  };

  async function onCapture(photo: any) {
    let imageUrl = `data:image/jpeg;base64,${photo}`;

    setImgPlate(imageUrl);

   // let getLat = null;
    //let getLong = null;

    imageUrl = await addExifLocation(imageUrl, geoLat, geoLon);
    const getLat = geoLat;
    const getLong = geoLon;

    setGpsInfo(`${getLat.toString()}, ${getLong.toString()}`);
    getApiPredictImage(imageUrl, getLat.toString(), getLong.toString());

    transformComponentRef.current?.resetTransform();
    setIsOpen(false);
  }

  useEffect(() => {
    isGeo = false;
    getGeo();
    return () => {
      if (isPlatform("capacitor")) {
        Geolocation.clearWatch({ id: geoWatch });
      } else {
        navigator.geolocation.clearWatch(geoWatch);
      }
      isGeo = false;
    };
  }, []);

  return (
    <>
      <IonPage id="main-content">
        <IonHeader style={{ display: isOpen ? "none" : "block" }}>
          <IonToolbar className="title-bar">
            <IconHeader />
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen>
          <div className="grid">
            <div className="col-12 md:col-6 md:col-offset-3">
              <div style={{ textAlign: "center", display: isOpen ? "none" : "block" }}>
                <div className="sticky-top" style={{ zIndex: 99, background: "white" }}>
                  <h1 style={{ padding: "10px" }}>ระบบอ่านป้ายทะเบียน</h1>
                </div>
                <IonGrid>
                  <IonRow>
                    <IonCol>
                      <IonButton onClick={onClickImportPhoto} expand="block" color="light" style={{ height: "5em" }}>
                        <IonIcon icon={folder}></IonIcon>&nbsp;จากไฟล์
                      </IonButton>
                    </IonCol>
                    <IonCol>
                      <IonButton onClick={onClickImportCamera} expand="block" color="light" style={{ height: "5em" }}>
                        <IonIcon icon={camera}></IonIcon>&nbsp;จากกล้อง
                      </IonButton>
                    </IonCol>
                  </IonRow>
                </IonGrid>

                {isGuide && <CameraGuide />}

                {imgPlate && (
                  <div className="flex-center" style={{ height: "240px" }}>
                    <TransformWrapper ref={transformComponentRef}>
                      <TransformComponent>
                        <img src={imgPlate} style={{ height: "240px" }}></img>
                      </TransformComponent>
                    </TransformWrapper>
                  </div>
                )}
              </div>

              <div style={{ textAlign: "left", display: isOpen ? "none" : "block" }}>
                {isLoad && (
                  <>
                    <Message severity="info" text="ข้อมูลการอ่านป้ายทะเบียน" className=" w-full justify-content-start" style={{ padding: "5px", fontWeight: "bold" }} />{" "}
                    <div style={{ textAlign: "center", color: "#aaa", padding: "1em" }}>
                      <IonSpinner name="circular" style={{ color: "#aaa" }}></IonSpinner>
                      <br />
                      กำลังอ่านป้ายทะเบียน...
                    </div>
                  </>
                )}

                {isError && (
                  <>
                    <Message severity="info" text="ข้อมูลการอ่านป้ายทะเบียน" className=" w-full justify-content-start" style={{ padding: "5px", fontWeight: "bold" }} />
                    <div style={{ textAlign: "center", padding: "1em" }}>
                      <IonText color="danger">
                        <h4>ไม่สามารถอ่านป้ายทะเบียนได้</h4>
                      </IonText>
                      <p style={{ color: "#aaa", fontSize: ".75em" }}>{errorMsg}</p>
                    </div>
                  </>
                )}

                {isResult && (
                  <>
                    <Message severity="info" text="ข้อมูลการอ่านป้ายทะเบียน" className=" w-full justify-content-start" style={{ padding: "5px", fontWeight: "bold" }} />
                    <div className="flex justify-content-center flex-wrap p-1">
                      <div className="flex align-items-center justify-content-center ">
                        <PlateResult plate={translateplatenum(plateNo)} province={translateprovince(plateProvince)} color={translateplatetype(plateDetail.platetype || "-")} />
                      </div>
                    </div>
                    <div className="p-2 text-left">
                      <div className="grid">
                        <div className="col-4 col-offset-1">
                          <b>ประเภทป้าย</b> :
                        </div>
                        <div className="col-7">{translateplatetype(plateDetail.platetype || "-")}</div>
                      </div>

                      <div className="grid">
                        <div className="col-4 col-offset-1">
                          <b>ประเภทรถ</b> :
                        </div>
                        <div className="col-7">{translatecartype(plateDetail.cartype || "-")}</div>
                      </div>

                      <div className="grid">
                        <div className="col-4 col-offset-1">
                          <b>ยี่ห้อรถ</b> :
                        </div>
                        <div className="col-7">{translatecarbrand(plateDetail.carmake || "-")}</div>
                      </div>

                      <div className="grid">
                        <div className="col-4 col-offset-1">
                          <b>สีรถ</b> :
                        </div>
                        <div className="col-7">{translatecarcolor(plateDetail.carcolor || "")}</div>
                      </div>
                    </div>
                    <Message severity="info" text="ข้อมูลการเฝ้าระวัง" className=" w-full justify-content-start" style={{ padding: "5px", fontWeight: "bold" }} />
                    <div className="flex justify-content-center flex-wrap">
                      <div className="flex align-items-center justify-content-center ">
                        <IonText color={blacklistColorStatus}>
                          <h4>{blacklistMessage}</h4>
                          {/* <p>{bdata}</p> */}
                        </IonText>
                      </div>
                    </div>

                    {isBlacklist && (
                      <>
                        <div className="p-2 text-center">
                          <img src={imgBlacklist} style={{ height: "240px" }}></img>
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
                              <b>แผนเผชิญเหตุ</b> :
                            </div>
                            <div className="col-7">{blacklistDetail.remark || ""}</div>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}

                {gpsInfo && (
                  <div>
                    <Message severity="info" text="ข้อมูลตำแหน่งพิกัด" className=" w-full justify-content-start" style={{ padding: "5px", fontWeight: "bold" }} />
                    <Message icon={<></>} severity="success" text={<span style={{ fontSize: "0.75em" }}>{`พิกัด: ${gpsInfo}`}</span>} style={{ margin: "2px", padding: "5px" }} />
                    <MapMini marker={gpsInfo} />
                  </div>
                )}
              </div>

              {isEdit && (
                <div className="p-2" style={{ display: isOpen ? "none" : "block" }}>
                  <p style={{ textAlign: "center" }}>แก้ไขป้ายทะเบียน</p>

                  <FloatLabel>
                    <InputText id="inputPlateNo" className="w-full" value={editPlateNo} onChange={(e) => setEditPlateNo(e.target.value)} />
                    <label htmlFor="inputPlateNo">ทะเบียนรถ</label>
                  </FloatLabel>
                  <br />
                  <FloatLabel>
                    <Dropdown inputId="inputPlateProvince" value={editPlateProvince} onChange={(e) => setEditPlateProvince(e.value)} options={recogProvince} optionLabel="PROVINCE_NAME" className="w-full" />
                    <label htmlFor="inputPlateProvince">จังหวัด</label>
                  </FloatLabel>
                </div>
              )}

              {/* {false && (isResult || isEdit) && (
                <IonGrid style={{ display: isOpen ? "none" : "block" }}>
                  <IonRow>
                    <IonCol>
                      {isEdit ? (
                        <IonButton expand="block" color="danger" onClick={() => cancelEditPlate()}>
                          <IonIcon icon={closeCircle}></IonIcon>&nbsp;ยกเลิก
                        </IonButton>
                      ) : (
                        <IonButton expand="block" color="secondary" onClick={() => editPlate()}>
                          <IonIcon icon={create}></IonIcon>&nbsp;แก้ไข
                        </IonButton>
                      )}
                    </IonCol>
                    {isEdit && (
                      <IonCol>
                        <IonButton expand="block" color="success" onClick={() => onSubmitPlate()}>
                          <IonIcon icon={checkmarkCircle}></IonIcon>&nbsp;ยืนยัน
                        </IonButton>
                      </IonCol>
                    )}
                  </IonRow>
                </IonGrid>
              )} */}
            </div>
          </div>
        </IonContent>

        <IonFooter style={{ display: isOpen ? "none" : "block" }} id="reg-footer">
          <TabMenu />
        </IonFooter>
        <IonModal isOpen={isOpen} backdropDismiss={false} onWillDismiss={async () => { }}>
          <div style={{ position: "fixed", top: 0, width: "auto", padding: "1.3em", left: 0, zIndex: 99 }}>
            <IonButton size="default" color="dark" onClick={() => setIsOpen(false)}>
              <IonIcon slot="start" icon={arrowBack}></IonIcon>
              ย้อนกลับ
            </IonButton>
          </div>

          <IonContent fullscreen>{isOpen && <CameraView output={onCapture} />}</IonContent>
        </IonModal>
      </IonPage>
    </>
  );
};

export default RecognizePage;
