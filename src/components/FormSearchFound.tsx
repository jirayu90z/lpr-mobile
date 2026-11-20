import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { provinceOpts, typePlateOpts, typeCarOpts, brandCarOpts, colorCarOpts } from "../utils/masterData";
import { IonButton, IonCard, IonCardContent } from "@ionic/react";
import { useForm, Controller } from "react-hook-form";
import { Card } from "primereact/card";
import { useEffect, useState } from "react";
import { getSites } from "../apis/masterdata";
import { MultiSelect } from "primereact/multiselect";
import { Calendar } from "primereact/calendar";
import moment from "moment";
import _ from "lodash";
import { getAlertConfig } from "../apis/checkbacklist";

function FormSearchFound({ onSubmitSearch, noCheckbox, showBlacklistType }: any) {
  const provinces = provinceOpts.map((p) => ({ label: p, value: p }));
  const brandCars = brandCarOpts.map((p) => ({ label: p, value: p }));

  const defaultAll = { label: "[ทั้งหมด]", value: "[ทั้งหมด]" };

  const [selectedCities, setSelectedCities] = useState([]);
  const [allGate, setAllGate] = useState([]);

  const [dateStart, setDateStart] = useState(moment().set({ hour: 0, minute: 0, second: 0, millisecond: 0 }).toDate());
  const [dateEnd, setDateEnd] = useState(moment().set({ hour: 23, minute: 59, second: 0, millisecond: 0 }).toDate());

  const newtypeBlacklistOpts = JSON.parse(getAlertConfig() || "[]");
  const maptypeBlacklistOpts = _.map(newtypeBlacklistOpts, (a: any) => ({ label: a.label, value: a.value }));

  const typeBlacklistOpts = [defaultAll, ...maptypeBlacklistOpts];

  const defaultValues = {
    blacklistType: "[ทั้งหมด]",
    plateNo: "",
    province: "[ทั้งหมด]",
    plateType: typePlateOpts[0],
    carType: typeCarOpts[0],
    carBrand: "[ทั้งหมด]",
    carColor: colorCarOpts[0],
    owner: "",
    address: "",
    remark: "",
    matches: ["exact"],
  };

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    watch,
    getValues,
    setValue,
  } = useForm({ defaultValues });

  const onSubmit = (data: any) => {
    data.dateFrom = moment(dateStart).format("YYYY-MM-DD HH:mm");
    data.dateTo = moment(dateEnd).format("YYYY-MM-DD HH:mm");

    data.checkpoint = selectedCities.length === allGate.length ? "" : _.map(selectedCities, (c: any) => c.code).join(",");

    if (!noCheckbox) {
      data.exact_match = getValues("matches").includes("exact") ? "true" : "false";
      data.regex_match = getValues("matches").includes("regex") ? "true" : "false";
    }

    // console.log(data);
    onSubmitSearch(data);
  };

  function onIngredientsChange(event: any) {
    // console.log(event);
    switch (event.value) {
      case "exact":
        if (event.checked) {
          setValue("matches", ["exact"]);
        } else {
          setValue("matches", [""]);
        }
        break;
      case "regex":
        if (event.checked) {
          setValue("matches", ["regex"]);
        } else {
          setValue("matches", [""]);
        }
        break;
      default:
        break;
    }
  }

  useEffect(() => {
    getSites().then((res) => {
      if (res.ok) {
        const defaultData: any = res.data.map((data: any) => ({
          name: data.cctv_name,
          code: data.ipaddress,
        }));
        setAllGate(defaultData);
        setSelectedCities(defaultData);
      }
    });

    return () => {};
  }, []);

  return (
    <Card style={{ margin: ".75em" }}>
      <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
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
                <Dropdown id={field.name} {...field} filter options={provinces} optionLabel="label" className="w-full p-inputtext-sm" />
              )}
            />
          </div>
        </div>

        {!noCheckbox && (
          <>
            <div className="grid">
              <div className="col">
                <Controller
                  name="matches"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div className="flex flex-wrap justify-content-left gap-3">
                      <div className="flex align-items-center">
                        <Checkbox
                          inputId="ingredient1"
                          {...field}
                          name="matches"
                          value="exact"
                          onChange={onIngredientsChange}
                          checked={getValues("matches").includes("exact")}
                        />
                        <label htmlFor="ingredient1" className="ml-2">
                          Exactly Match
                        </label>
                      </div>
                      <div className="flex align-items-center">
                        <Checkbox
                          inputId="ingredient2"
                          {...field}
                          name="matches"
                          value="regex"
                          onChange={onIngredientsChange}
                          checked={getValues("matches").includes("regex")}
                        />
                        <label htmlFor="ingredient2" className="ml-2">
                          Regex Match
                        </label>
                      </div>
                    </div>
                  )}
                />
              </div>
            </div>
          </>
        )}

        <div className="grid">
          <div className="col">
            <p>จุดที่พบ</p>
            <MultiSelect
              value={selectedCities}
              onChange={(e) => {
                setSelectedCities(e.value);
              }}
              options={allGate}
              optionLabel="name"
              placeholder="จุดที่พบ"
              maxSelectedLabels={1}
              style={{ width: "100%" }}
              selectAllLabel="ทุกจุดที่ตรวจพบ"
              selectedItemsLabel={allGate.length === selectedCities.length ? "ทุกจุดที่ตรวจพบ" : "{0} รายการ"}
            />
          </div>
        </div>

        {showBlacklistType && (
          <>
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
          </>
        )}

        <div className="grid">
          <div className="col-6">
            <p>ประเภทป้าย</p>
            <Controller
              name="plateType"
              control={control}
              render={({ field, fieldState }) => (
                <Dropdown id={field.name} {...field} options={typePlateOpts} optionLabel="label" className="w-full p-inputtext-sm" />
              )}
            />
          </div>
          <div className="col-6">
            <p>ประเภทรถ</p>
            <Controller
              name="carType"
              control={control}
              render={({ field, fieldState }) => (
                <Dropdown id={field.name} {...field} options={typeCarOpts} optionLabel="label" className="w-full p-inputtext-sm" />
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
                <Dropdown id={field.name} {...field} options={brandCars} optionLabel="label" className="w-full p-inputtext-sm" />
              )}
            />
          </div>
          <div className="col-6">
            <p>สีรถ</p>
            <Controller
              name="carColor"
              control={control}
              render={({ field, fieldState }) => (
                <Dropdown id={field.name} {...field} options={colorCarOpts} optionLabel="label" className="w-full p-inputtext-sm" />
              )}
            />
          </div>
        </div>

        <div className="grid">
          <div className="col-6">
            <p>ตั้งแต่</p>
            <Calendar value={dateStart} onChange={(e: any) => setDateStart(e.value)} style={{ width: "100%" }} showTime hourFormat="24" dateFormat="dd/mm/yy" />
          </div>
          <div className="col-6">
            <p>จนถึง</p>
            <Calendar value={dateEnd} onChange={(e: any) => setDateEnd(e.value)} style={{ width: "100%" }} showTime hourFormat="24" dateFormat="dd/mm/yy" />
          </div>
        </div>

        <IonButton size="large" expand="block" fill="solid" color="primary" className="mt-2" type="submit">
          ค้นหา
        </IonButton>
      </form>
    </Card>
  );
}

export default FormSearchFound;
