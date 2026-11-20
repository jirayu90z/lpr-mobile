import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { provinceOpts, typePlateOpts, typeCarOpts, brandCarOpts, colorCarSearchOpts as colorCarOpts, typePlateOpts2, typeCarOpts2 } from "../utils/masterData";
import { IonButton, IonCard, IonCardContent } from "@ionic/react";
import { useForm, Controller } from "react-hook-form";
import { Card } from 'primereact/card';
import { getAlertConfig } from "../apis/checkbacklist";
import _ from "lodash";

function FormSearchCar({ onSubmitSearch }: any) {
  const provinces = provinceOpts.map((p) => ({ label: p, value: p }));
  const brandCars = brandCarOpts.map((p) => ({ label: p, value: p }));

  const defaultAll :any = { label: "[ทั้งหมด]", value: "" };

  const newtypeBlacklistOpts = JSON.parse(getAlertConfig() || "[]");
  const maptypeBlacklistOpts = _.map(newtypeBlacklistOpts,(a:any)=>({ label: a.label, value: a.value}));

  const typeBlacklistOpts = ([defaultAll,...maptypeBlacklistOpts])

  const defaultValues = {
    blacklistType: typeBlacklistOpts[0],
    plateNo: "",
    province: "[ทั้งหมด]",
    plateType: typePlateOpts[0],
    carType: typeCarOpts[0],
    carBrand: "[ทั้งหมด]",
    carColor: colorCarOpts[0],
    owner: "",
    address: "",
    remark: "",
  };

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    watch,
  } = useForm({ defaultValues });

  const onSubmit = (data: any) => {
    
    onSubmitSearch(data);
  };

  return (
    <Card style={{ margin: ".75em" }}>
        <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
          <div className="grid">
            <div className="col">
              <p>การเฝ้าระวัง</p>
              <Controller
                name="blacklistType"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={typeBlacklistOpts} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
          </div>
          <div className="grid">
            <div className="col">
              <p>ทะเบียนรถ</p>
              <Controller
                name="plateNo"
                control={control}
                render={({ field, fieldState }) => (
                  <InputText id={field.name} {...field} autoFocus className="w-full p-inputtext-sm" style={{ color: "black" }} />
                )}
              />
            </div>
            <div className="col">
              <p>จังหวัด-หน่วยงาน</p>
              <Controller
                name="province"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={provinces} optionLabel="label" className="w-full p-inputtext-sm" filter />
                )}
              />
            </div>
          </div>
          <div className="grid">
            <div className="col-6">
              <p>ประเภทป้าย</p>
              <Controller
                name="plateType"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={typePlateOpts2} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
            <div className="col-6">
              <p>ประเภทรถ</p>
              <Controller
                name="carType"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={typeCarOpts2} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
          </div>

          <div className="grid">
            <div className="col-6">
              <p>ยี่ห้อรถ</p>
              <Controller
                name="carBrand"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={brandCars} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
            <div className="col-6">
              <p>สีรถ</p>
              <Controller
                name="carColor"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={colorCarOpts} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
          </div>

          <div className="grid">
            <div className="col">
              <p>เจ้าของเรื่อง</p>
              <Controller
                name="owner"
                control={control}
                render={({ field, fieldState }) => (
                  <InputText id={field.name} {...field} autoFocus className="w-full p-inputtext-sm" style={{ color: "black" }} />
                )}
              />
            </div>
          </div>
          <div className="grid">
            <div className="col">
              <p>รายละเอียดคดี</p>
              <Controller
                name="address"
                control={control}
                render={({ field, fieldState }) => (
                  <InputText id={field.name} {...field} autoFocus className="w-full p-inputtext-sm" style={{ color: "black" }} />
                )}
              />
            </div>
          </div>
          <div className="grid">
            <div className="col">
              <p>แผนเผชิญเหตุ</p>
              <Controller
                name="remark"
                control={control}
                render={({ field, fieldState }) => (
                  <InputText id={field.name} {...field} autoFocus className="w-full p-inputtext-sm" style={{ color: "black" }} />
                )}
              />
            </div>
          </div>

          <IonButton size="large" expand="block" fill="solid" color="primary" className="mt-2" type="submit">
            ค้นหา
          </IonButton>
        </form>
      
    </Card>
  );
}

export default FormSearchCar;
