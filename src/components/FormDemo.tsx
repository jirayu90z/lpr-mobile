import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { useState } from "react";
import { provinceOpts, typePlateOpts, typeBlacklistOpts, typeCarOpts, brandCarOpts, colorCarOpts } from "../utils/masterData";
import { IonButton, IonCard, IonCardContent } from "@ionic/react";
import { useForm, Controller } from "react-hook-form";

function FormSearchCar({ onSubmitSearch }: any) {
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedCities, setSelectedCities] = useState(null);

  const provinces = provinceOpts.map((p) => ({ label: p, value: p }));
  const brandCars = brandCarOpts.map((p) => ({ label: p, value: p }));

  const defaultAll = { label: "[ทั้งหมด]", value: "[ทั้งหมด]" };

  const defaultValues = {
    blacklistType: typeBlacklistOpts[0],
    plateNo: "",
    province: provinces[0].label,
    plateType: typePlateOpts[0],
    carType: typeCarOpts[0],
    carBrand: brandCars[0].label,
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
    <IonCard style={{ margin: ".5em" }}>
      <IonCardContent>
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
                  <Dropdown id={field.name} {...field} autoFocus options={provinces} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
          </div>
          <div className="grid">
            <div className="col">
              <p>ประเภทป้าย</p>
              <Controller
                name="plateType"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={typePlateOpts} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
            <div className="col">
              <p>ประเภทรถ</p>
              <Controller
                name="carType"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={typeCarOpts} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
          </div>

          <div className="grid">
            <div className="col">
              <p>ยี่ห้อรถ</p>
              <Controller
                name="carBrand"
                control={control}
                render={({ field, fieldState }) => (
                  <Dropdown id={field.name} {...field} autoFocus options={brandCars} optionLabel="label" className="w-full p-inputtext-sm" />
                )}
              />
            </div>
            <div className="col">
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
              <p>ที่อยู่เจ้าของเรื่อง</p>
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
              <p>หมายเหตุ</p>
              <Controller
                name="remark"
                control={control}
                render={({ field, fieldState }) => (
                  <InputText id={field.name} {...field} autoFocus className="w-full p-inputtext-sm" style={{ color: "black" }} />
                )}
              />
            </div>
          </div>

          <IonButton size="large" expand="block" fill="solid" color="dark" className="mt-2" type="submit">
            ค้นหา
          </IonButton>
        </form>
      </IonCardContent>
    </IonCard>
  );
}

export default FormSearchCar;
