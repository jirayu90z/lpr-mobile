import { InputText } from "primereact/inputtext";

import { IonButton, IonCard, IonCardContent, useIonToast } from "@ionic/react";
import { useForm, Controller } from "react-hook-form";
import { Card } from "primereact/card";
import _ from "lodash";
import { getApiKeyEngine, getPortEngine, getServerEngine, protocol, setServerEngine } from "../apis/server";

function FormSetting({}: any) {
  const defaultValues = {
    defaultEnginePort: getPortEngine(),
    defaultEngineIp: getServerEngine().replace(protocol, ""),
    defaultEngineApiKey: getApiKeyEngine(),
  };

  const {
    control,
    formState: { errors, isValid },
    handleSubmit,
    reset,
    watch,
    register,
  } = useForm({ defaultValues, reValidateMode: "onBlur", mode: "all" });

  const [present] = useIonToast();

  const regexIp = /^(\b25[0-5]|\b2[0-4][0-9]|\b[01]?[0-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/;

  const presentToast = (message: string, type: string) => {
    present({
      message,
      duration: 3000,
      position: "bottom",
      color: type,
      positionAnchor: "main-footer",
    });
  };

  const onSubmit = (data: any) => {
    console.log(data);
    setServerEngine(data.defaultEngineIp, data.defaultEnginePort, data.defaultEngineApiKey);
    presentToast("บันทึกข้อมูลสำเร็จ", "success");
  };

  const onError = () => {
    presentToast("โปรดระบุ LPR Engine Server Host", "warning");
  };

  return (
    <Card style={{ margin: ".75em" }}>
      <form onSubmit={handleSubmit(onSubmit, onError)} className="p-fluid">
        <div className="grid" style={{ color: "#999" }}>
          <div className="col-12">
            <span>LPR Server : {localStorage.getItem("serverdata") || ""}</span>
          </div>
          <div className="col-12">
            <span>User : {_.toUpper(localStorage.getItem("app_userid") || "")}</span>
          </div>
        </div>
        <div className="grid">
          <div className="col">
            <h4>LPR Engine Settings</h4>
          </div>
        </div>
        <div className="grid">
          <div className="col-4">
            <p>Server Host :</p>
          </div>
          <div className="col-8">
            <Controller
              name="defaultEngineIp"
              control={control}
              render={({ field, fieldState }) => <InputText id={field.name} {...field} className="w-full p-inputtext-sm" style={{ color: "black" }} placeholder="IP Address / Hostname" color={errors.defaultEngineIp ? "danger" : "primary"} {...register("defaultEngineIp", { required: true })} />}
            />
          </div>
        </div>
        <div className="grid">
          <div className="col-4">
            <p>Port :</p>
          </div>
          <div className="col-8">
            <Controller name="defaultEnginePort" control={control} render={({ field, fieldState }) => <InputText id={field.name} {...field} className="w-full p-inputtext-sm" style={{ color: "black" }} type="number" required min={0} max={65535} />} />
          </div>
        </div>
        <div className="grid" style={{display: "none"}}>
          <div className="col-4">
            <p>API Key :</p>
          </div>
          <div className="col-8">
            <Controller name="defaultEngineApiKey" control={control} render={({ field, fieldState }) => <InputText id={field.name} {...field} className="w-full p-inputtext-sm" style={{ color: "black" }} />} />
          </div>
        </div>

        <IonButton size="default" expand="block" fill="solid" color="primary" className="mt-2" type="submit">
          บันทึก
        </IonButton>
      </form>
    </Card>
  );
}

export default FormSetting;
