import { IonCard, IonCardContent, IonCol, IonGrid, IonRow, IonText, useIonRouter } from "@ionic/react";
import "../css/ExploreContainer.css";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from "chart.js";
import _ from "lodash";
import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";

import { getDashboard, getDashboardConfig } from "../apis/dashboard";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

interface ContainerProps {}

const DashboardMini: React.FC<ContainerProps> = () => {
  const router = useIonRouter();

  const rawDashboardData = {
    amountbyhour: [],
    amountbyprovince: [],
    amountbycartype: [],
    amountalert: 0,
    amountgeneral: 0,
    amountwhite: 0,
  };

  const [resultData, setResultData] = useState(rawDashboardData);
  // const [textFromDate, setTextFromDate] = useState("");
  // const [textToDate, setTextToDate] = useState("");
  // const [day, setDay] = useState(1);

  function changeDashboardDay(day: number) {
    //setDay(day);
    // $("#dashboardDay").html(dashboardCurrentDay);

    const toDate = new Date();
    const fromDate = new Date();

    // const optFormatDate: any = {
    //   year: "numeric",
    //   month: "long",
    //   day: "numeric",
    //   timeZone: 'Asia/Bangkok',
    // };
    //setTextToDate(toDate.toLocaleDateString("th-TH", optFormatDate));
    //setTextFromDate(fromDate.toLocaleDateString("th-TH", optFormatDate));

    const from = fromDate.toISOString().substring(0, 10);
    const to = toDate.toISOString().substring(0, 10);

    getDashboard(from, to, day)
      .then((res) => {
        if (res.status === 200) mapDashboardData(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {});
  }

  function mapDashboardData(data: any) {
    console.log(data);

    const globalDashboardConfig = JSON.parse(getDashboardConfig());

    const showProvince = (globalDashboardConfig.province || []).filter((p: any) => p.value === true);
    const rangeTime = parseInt(globalDashboardConfig.hourtime);

    // HOUR
    const amountbyhour: any[] = [];
    let indexHour = 0;
    do {
      amountbyhour.push({ hour: `${indexHour}:00-${indexHour + rangeTime}:00`, amount: 0 });
      indexHour += rangeTime;
    } while (indexHour < 24);

    (data.amountbyhour || []).forEach(function (h: any) {
      const f = Math.floor(parseInt(h.hour) / rangeTime);
      amountbyhour[f].amount += h.amount;
    });

    data.amountbyhour = amountbyhour;

    // PRROVINCE
    let allProvince = data.amountallprovince;
    const amountbyprovince = showProvince.map(function (p: any) {
      const prov = p.name.replaceAll(/\s+/g, "");
      const f = data.amountbyprovince.filter((d: any) => d.province === prov);
      allProvince = allProvince - (f.length > 0 ? f[0].amount : 0);
      return {
        province: prov,
        amount: f.length > 0 ? f[0].amount : 0,
      };
    });

    amountbyprovince.push({
      province: "อื่นๆ",
      amount: allProvince,
    });

    data.amountbyprovince = amountbyprovince;

    // CAR TYPE
    const showCarType = (globalDashboardConfig.vehicles || []).map((v: any) => v.value);
    const calcCartype = (type: any) => {
      return data.amountbycartype.filter((v: any) => v.cartype === type);
    };

    let allCartype = data.amountallcartype;
    let percentCartype = 100;
    let amountbycartype = [];
    for (const cartype of showCarType) {
      const c = calcCartype(cartype);
      allCartype = allCartype - (c.length > 0 ? c[0].amount : 0);
      percentCartype = percentCartype - (c.length > 0 ? c[0].percent : 0);
      console.log(percentCartype);
      amountbycartype.push({
        cartype,
        amount: c.length > 0 ? c[0].amount : 0,
        percent: c.length > 0 ? c[0].percent : 0,
      });
    }

    amountbycartype = _.orderBy(amountbycartype, "amount", "desc");

    amountbycartype.push({
      cartype: "รถประเภทอื่นๆ",
      amount: allCartype,
      percent: allCartype === 0 ? 0 : percentCartype,
    });

    data.amountbycartype = amountbycartype;

    setResultData(data);
  }

  useEffect(() => {
    changeDashboardDay(0);

    const intval = setInterval(() => {
      changeDashboardDay(0);
    }, 60000);

    return () => {
      clearInterval(intval);
    };
  }, []);

  return (
    <div style={{ padding: "0.5em", background: "#333" }}>
      <IonGrid>
        <IonRow>
          <IonCol size="auto">
            <h1>
              <IonText color="danger">Summary</IonText>
            </h1>
          </IonCol>
          <IonCol style={{ textAlign: "right", paddingTop: "2em" }}>
            <IonText
              color="medium"
              style={{ cursor: "pointer" }}
              onClick={() => {
                router.push("/dashboard", "forward", "replace");
              }}
            >
              See More
            </IonText>
          </IonCol>
        </IonRow>
      </IonGrid>

      <IonRow>
        <IonCol size="12" sizeMd="6">
          <IonCard style={{ margin: "1em .5em" }}>
            <IonCardContent>
              <div>
                <h2 style={{ textAlign: "center" }}>จำนวนรถที่พบตามช่วงเวลา</h2>
                <p style={{ height: "200px" }}>
                  <Bar
                    id="barCar"
                    options={{
                      maintainAspectRatio: false,
                      plugins: {
                        legend: {
                          display: false,
                        },
                      },
                    }}
                    data={{
                      labels: resultData.amountbyhour.map((amount: any) => amount.hour),
                      datasets: [
                        {
                          label: "",
                          data: resultData.amountbyhour.map((amount: any) => amount.amount),
                          backgroundColor: "#D50000",
                          borderColor: "#D50000",
                          borderWidth: 1,
                        },
                      ],
                    }}
                  />
                </p>
              </div>
            </IonCardContent>
          </IonCard>
        </IonCol>
        <IonCol size="12" sizeMd="6">
          <IonCard style={{ margin: "1em .5em" }}>
            <IonCardContent>
              <div>
                <h2 style={{ textAlign: "center" }}>ชนิดของยานพาหนะ</h2>
                <div>
                  <table id="dashboard_table" className="dashboard_table" width="100%">
                    <thead>
                      <tr>
                        <th>ยานพาหนะ</th>
                        <th>จำนวน</th>
                        <th>อัตราส่วน</th>
                      </tr>
                    </thead>
                    <tbody>
                      {resultData.amountbycartype.map((car: any, i) => (
                        <tr key={i}>
                          <td className="td_left">{car.cartype}</td>
                          <td className="td_right">{(car.amount || 0).toLocaleString("th-TH")}</td>
                          <td className="td_right font-bold">{(car.percent || 0).toFixed(2)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </IonCardContent>
          </IonCard>
        </IonCol>
      </IonRow>
    </div>
  );
};

export default DashboardMini;
