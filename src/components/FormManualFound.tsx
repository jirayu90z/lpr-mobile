
import type { PickFilesResult } from "@capawesome/capacitor-file-picker";
import { FilePicker } from "@capawesome/capacitor-file-picker";
import { IonIcon, IonButton, IonText, isPlatform, useIonToast } from "@ionic/react";
import { chevronDown, chevronUp, folder, image } from "ionicons/icons";
import _ from "lodash";
import { Card } from "primereact/card";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { Message } from "primereact/message";
import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import type { ReactZoomPanPinchRef} from "react-zoom-pan-pinch";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";

import { generateCarImage } from "../apis/carimage";
import { getAlertConfig } from "../apis/checkbacklist";
import { provinceOpts, typePlateOpts2, typeCarOpts2, colorCarOpts } from "../utils/masterData";

function FormManualFound({ onSubmitForm }: any):any {
  const provinces = provinceOpts.filter((p) => p !== "[ทั้งหมด]").map((p) => ({ label: p, value: p }));
  const typePlate = typePlateOpts2.filter((p) => p.label !== "[ทั้งหมด]");
  const colorCarOpt = colorCarOpts.filter((p) => p.label !== "[ทั้งหมด]");
  const typeCarOpt = typeCarOpts2.filter((p) => p.label !== "[ทั้งหมด]");

  const [isRequire, setIsRequire] = useState(false);
  const [isMore, setIsMore] = useState(false);

  const newtypeBlacklistOpts = JSON.parse(getAlertConfig() || "[]");
  const maptypeBlacklistOpts = _.map(newtypeBlacklistOpts, (a: any) => ({ label: a.label, value: a.value }));

  const typeBlacklistOpts = [...maptypeBlacklistOpts];

  const [imgPlate, setImgPlate] = useState("");

 //  const [errorMsg, setErrorMsg] = useState("");
  // const [gpsInfo, setGpsInfo] = useState("");

  const defaultValues = {
    plateNo: "",
    province: "ไม่ทราบจังหวัด",
    plateType: "Unknown",
    carType: "Unknown",
    carBrand: "",
    carColor: "Unknown",
    owner_name: "",
    address: "",
    remark: "",
    owner_address: "",
    blacklistType: "",
  };

  const {
    control,
    //formState: { errors },
    handleSubmit,
    // reset,
    watch,
    setFocus,
    getValues,
  } = useForm({ defaultValues });

  const transformComponentRef = useRef<ReactZoomPanPinchRef | null>(null);

  const [present] = useIonToast();
  const presentToast = (message: string, type: string, time?: number) => {
    present({
      message,
      duration: time ?? 3500,
      position: "bottom",
      color: type,
      positionAnchor: "reg-footer",
    });
  };

  const onSubmit = (data: any) => {
    setIsRequire(false);

    console.log({ data });

    if (data.plateNo === "" || data.province === "" || data.blacklistType === "") {
      setIsRequire(true);
      setFocus("plateNo");
    } else if (imgPlate === "") {
      presentToast("โปรดอัปโหลดภาพรถหรือสร้างภาพป้ายทะเบียน", "warning");
    } else {
      data.image = imgPlate;
      onSubmitForm(data);
    }
  };

  function toggleMore() {
    setIsMore(!isMore);
  }

  async function pickFileImport(type: string) {
    let getimage: PickFilesResult | any;

    switch (type) {
      case "android":
        getimage = await FilePicker.pickFiles({
          limit: 1,
          readData: true,
        });
        break;
      case "ios":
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
      const imageUrl = `data:${image.mimeType};base64,${image.data}`;

      if (imageUrl) {
        setImgPlate(imageUrl);
        transformComponentRef.current?.resetTransform();
        // Can be set to the src of an image now
      }
    } else {
      presentToast("Import File with Image Format", "warning");
    }
  }

  const onClickImportPhoto = async () => {
    if (isPlatform("android")) {
      FilePicker.checkPermissions().then(async (per) => {
        // alert(JSON.stringify(per));
        if (per.accessMediaLocation === "granted" || per.readExternalStorage === "granted") {
          pickFileImport("android");
        } else {
          presentToast("Please Allow FilePicker Permissions", "warning");
          FilePicker.requestPermissions({ permissions: ["readExternalStorage", "accessMediaLocation"] }).then((per) => {
            if (per.readExternalStorage === "granted" || per.accessMediaLocation === "granted") onClickImportPhoto();
            else presentToast("Please Allow FilePicker Permissions in Setting", "warning");
          });
        }
      });
    } else if (isPlatform("ios")) {
      pickFileImport("ios");
    } else {
      pickFileImport("android");
    }
  };

  const onClickCreatePhoto = async () => {
    const plateNo = getValues("plateNo");
    const province = getValues("province");
    const carType = getValues("carType");

    if (plateNo === "") {
      setIsRequire(true);
      setFocus("plateNo");
      return;
    }

    setIsRequire(false);

    generateCarImage(carType, plateNo, province).then((imageUrl) => {
      setImgPlate(imageUrl);
      transformComponentRef.current?.resetTransform();
    });
  };

  useEffect(() => {
    setTimeout(() => {
      setFocus("plateNo");
    }, 50);

    return () => {};
  }, []);

  return (
    <Card style={{ margin: ".75em" }}>
      <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
        {isRequire && (
          <div style={{ margin: "0", color: "#cb1a27" }} className="ion-text-center">
            <Message severity="error" text={"ระบุ ทะเบียนรถ และ จังหวัด-หน่วยงาน และ การเฝ้าระวัง"} style={{ padding: "2px" }} />
          </div>
        )}

        <div className="grid">
          <div className="col-6">
            <p>ทะเบียนรถ</p>
            <Controller
              name="plateNo"
              control={control}
              render={({ field,  }) => <InputText id={field.name} {...field} autoFocus className="w-full p-inputtext-sm" style={{ color: "black" }} placeholder="(ต้องระบุ)" invalid={isRequire} />}
            />
          </div>
          <div className="col-6">
            <p>จังหวัด-หน่วยงาน</p>
            <Controller
              name="province"
              control={control}
              render={({ field,  }) => <Dropdown id={field.name} {...field} options={provinces} optionLabel="label" className="w-full p-inputtext-sm" filter placeholder="(ต้องระบุ)" invalid={isRequire} />}
            />
          </div>

          <div className="col-12">
            <p>การเฝ้าระวัง</p>
            <Controller
              name="blacklistType"
              control={control}
              render={({ field,  }) => <Dropdown id={field.name} {...field} options={typeBlacklistOpts} optionLabel="label" className="w-full p-inputtext-sm" placeholder="(ต้องระบุ)" invalid={isRequire} />}
            />
          </div>

          <div className="col-12">
            <div className="grid">
              <div className="col-5 col-offset-1">
                <IonButton onClick={onClickImportPhoto} expand="block" color="light" style={{ height: "4em" }}>
                  <IonIcon icon={folder}></IonIcon>&nbsp;อัปโหลดรูปภาพ
                </IonButton>
              </div>
              <div className="col-5">
                <IonButton onClick={onClickCreatePhoto} expand="block" color="light" style={{ height: "4em" }}>
                  <IonIcon icon={image}></IonIcon>&nbsp;สร้างรูปภาพจำลองทะเบียนรถ
                </IonButton>
              </div>
            </div>
          </div>
          <div className="col-12">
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
        </div>

        <div
          style={{ textAlign: "center", paddingTop: "1em", cursor: "pointer" }}
          onClick={() => {
            toggleMore();
          }}
        >
          <IonText color="primary">
            เพิ่มเติม <IonIcon icon={isMore ? chevronUp : chevronDown} style={{ position: "relative", top: "2px" }}></IonIcon>
          </IonText>
        </div>

        {isMore && (
          <>
            <div className="grid">
              <div className="col-6">
                <p>ประเภทป้าย</p>
                <Controller name="plateType" control={control} render={({ field,  }) => <Dropdown id={field.name} {...field} options={typePlate} optionLabel="label" className="w-full p-inputtext-sm" />} />
              </div>
              <div className="col-6">
                <p>ประเภทรถ</p>
                <Controller name="carType" control={control} render={({ field,  }) => <Dropdown id={field.name} {...field} options={typeCarOpt} optionLabel="label" className="w-full p-inputtext-sm" />} />
              </div>
            </div>

            <div className="grid">
              <div className="col-6">
                <p>ยี่ห้อรถ</p>
                <Controller name="carBrand" control={control} render={({ field,  }) => <InputText id={field.name} {...field} className="w-full p-inputtext-sm" style={{ color: "black" }} />} />
              </div>
              <div className="col-6">
                <p>สีรถ</p>
                <Controller name="carColor" control={control} render={({ field,  }) => <Dropdown id={field.name} {...field} options={colorCarOpt} optionLabel="label" className="w-full p-inputtext-sm" />} />
              </div>
            </div>

            <div className="grid">
              <div className="col-12">
                <p>เจ้าของเรื่อง</p>
                <Controller name="owner_name" control={control} render={({ field,  }) => <InputText id={field.name} {...field} className="w-full p-inputtext-sm" style={{ color: "black" }} />} />
              </div>
            </div>

            <div className="grid">
              <div className="col-12">
                <p>รายละเอียดคดี</p>
                <Controller name="owner_address" control={control} render={({ field,  }) => <InputText id={field.name} {...field} className="w-full p-inputtext-sm" style={{ color: "black" }} />} />
              </div>
            </div>

            <div className="grid">
              <div className="col-12">
                <p>แผนเผชิญเหตุ</p>
                <Controller name="remark" control={control} render={({ field,  }) => <InputText id={field.name} {...field} className="w-full p-inputtext-sm" style={{ color: "black" }} />} />
              </div>
            </div>
          </>
        )}

        <IonButton size="large" expand="block" fill="solid" color="primary" className="mt-3" type="submit">
          ส่งข้อมูล
        </IonButton>
      </form>

      <div style={{ display: "none" }}>
        <canvas id="blacklist_canvas"></canvas>
      </div>
    </Card>
  );
}

export default FormManualFound;
