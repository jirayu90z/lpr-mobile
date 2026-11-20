import { IonButton, IonCard, IonCardContent, IonCol, IonGrid, IonRow, IonText } from "@ionic/react";
import "../css/ExploreContainer.css";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from "chart.js";
import { Bar, Pie } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { getDashboard, getDashboardConfig } from "../apis/dashboard";
import _ from "lodash";
import { getConfigSession } from "../apis/auth";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

interface ContainerProps {}

let timeOutRefresh: any = null;

const DashboardContainer: React.FC<ContainerProps> = () => {
  const rawDashboardData = {
    amountbyhour: [],
    amountbyprovince: [],
    amountbycartype: [],
    amountalert: 0,
    amountwatch: 0,
    amountwhite: 0,
  };

  const [resultData, setResultData] = useState(rawDashboardData);
  const [textFromDate, setTextFromDate] = useState("");
  const [textToDate, setTextToDate] = useState("");
  const [day, setDay] = useState(0);

  const [checkDuration, setCheckDuration] = useState<any>([]);

  const [groupAlert, setGroupAlert] = useState([]);

  function changeDashboardDay(day: number) {
    setDay(day);
    if (timeOutRefresh !== null) clearTimeout(timeOutRefresh);

    let toDate, fromDate;

    if (day === 0) {
      toDate = new Date();
      fromDate = new Date();
    } else {
      toDate = new Date(new Date().getTime() - 24 * 3600 * 1000);
      fromDate = new Date(new Date().getTime() - day * (24 * 3600 * 1000));
    }

    const optFormatDate: any = {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Bangkok",
    };
    setTextToDate(toDate.toLocaleDateString("th-TH", optFormatDate));
    setTextFromDate(fromDate.toLocaleDateString("th-TH", optFormatDate));

    const from = fromDate.toISOString().substring(0, 10);
    const to = toDate.toISOString().substring(0, 10);

    getDashboard(from, to, day)
      .then((res) => {
        // console.log(res);
        if (res.status === 200) {
          mapDashboardData(res.data);
          if (day === 0)
            timeOutRefresh = setTimeout(() => {
              changeDashboardDay(day);
            }, 60000);
        }
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {});
  }

  function mapDashboardData(data: any) {
    const globalDashboardConfig = JSON.parse(getDashboardConfig());
    const globalAlertConfig = JSON.parse(getConfigSession("alert"));

    const showProvince = (globalDashboardConfig.province || []).filter((p: any) => p.value === true);
    const rangeTime = parseInt(globalDashboardConfig.hourtime);

    // ALERT
    var alerts = (globalDashboardConfig.alert || []).map((a: any) => {
      const alertLabel = globalAlertConfig.find((ga: any) => ga.value === a.value) || {};
      const alertAmount = ((data.amountbyalerts || []).find((da: any) => da.type === a.value) || {}).amount;
      return {
        type: a.value,
        label: alertLabel.label || "",
        amount: alertAmount || 0,
        color: alertLabel.color || "#dddddd",
      };
    });
    console.log(alerts);
    setGroupAlert(alerts);

    // HOUR
    var amountbyhour: any[] = [];
    var indexHour = 0;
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
    var amountbyprovince = showProvince.map(function (p: any) {
      const prov = p.name.replaceAll(/\s+/g, "");
      const f = data.amountbyprovince.filter((d: any) => d.province === prov);
      allProvince = allProvince - (f.length > 0 ? f[0].amount : 0);
      return {
        province: prov,
        amount: f.length > 0 ? f[0].amount : 0,
      };
    });

    amountbyprovince = _.orderBy(amountbyprovince, "amount", "desc");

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

    const globalDashboardConfig = JSON.parse(getDashboardConfig());
    const durations = (globalDashboardConfig.duration ?? []).map((d: any) => d.value);
    setCheckDuration(durations);

    return () => {};
  }, []);

  const pieColor = ["#D50000", "#C51162", "#AA00FF", "#6200EA", "#304FFE", "#0091EA", "#00B8D4", "#00BFA5", "#00C853", "#64DD17", "#AEEA00", "#FFD600", "#DD2C00", "#37474F"];

  return (
    <div id="container">
      <div className="sticky-top" style={{ zIndex: 99, background: "white" }}>
        <div>
          <IonButton fill={day === 0 ? "solid" : "outline"} onClick={() => changeDashboardDay(0)}>
            วันนี้
          </IonButton>
          {checkDuration.includes("1day") && (
            <IonButton fill={day === 1 ? "solid" : "outline"} onClick={() => changeDashboardDay(1)}>
              เมื่อวานนี้
            </IonButton>
          )}
          {checkDuration.includes("7day") && (
            <IonButton fill={day === 7 ? "solid" : "outline"} onClick={() => changeDashboardDay(7)}>
              7 วัน
            </IonButton>
          )}
          {checkDuration.includes("30day") && (
            <IonButton fill={day === 30 ? "solid" : "outline"} onClick={() => changeDashboardDay(30)}>
              30 วัน
            </IonButton>
          )}
          {checkDuration.includes("90day") && (
            <IonButton fill={day === 90 ? "solid" : "outline"} onClick={() => changeDashboardDay(90)}>
              3 เดือน
            </IonButton>
          )}
          {checkDuration.includes("180day") && (
            <IonButton fill={day === 180 ? "solid" : "outline"} onClick={() => changeDashboardDay(180)}>
              6 เดือน
            </IonButton>
          )}
        </div>

        {day === 0 && (
          <strong>
            สรุปสถิติประจำวัน
            <br />
            วันที่ {textFromDate}
          </strong>
        )}
        {day === 1 && (
          <strong>
            สรุปสถิติย้อนหลัง
            <br />
            วันที่ {textFromDate}
          </strong>
        )}

        {day > 1 && (
          <strong>
            สรุปสถิติย้อนหลัง ระหว่างวันที่ <br />
            {textFromDate} ถึง {textToDate}{" "}
          </strong>
        )}
      </div>

      <IonRow>
        <IonCol size="12" sizeMd="6">
          <IonCard style={{ marginBottom: "1em" }}>
            <IonCardContent>
              <div>
                <p style={{ color: "black" }}>จำนวนรถที่พบตามช่วงเวลา</p>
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
                          backgroundColor: pieColor[0],
                          borderColor: pieColor[0],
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
          <IonCard style={{ marginBottom: "1em" }}>
            <IonCardContent>
              <div>
                <p style={{ color: "black" }}>จังหวัดที่ตรวจพบ</p>
                <div style={{ height: "200px" }}>
                  <Pie
                    id="pieProvince"
                    width={400}
                    height={200}
                    options={{
                      maintainAspectRatio: false,
                      responsive: true,
                      plugins: {
                        legend: {
                          position: "right",
                          align: "start",
                          labels: { boxWidth: 10 },
                        },
                      },
                    }}
                    data={{
                      labels: resultData.amountbyprovince.map((amount: any) => amount.province),
                      datasets: [
                        {
                          data: resultData.amountbyprovince.map((amount: any) => amount.amount),
                          backgroundColor: pieColor.map((p) => p + "dd"),
                          borderColor: pieColor,
                          borderWidth: 1,
                        },
                      ],
                    }}
                  />
                </div>
              </div>
            </IonCardContent>
          </IonCard>
        </IonCol>
        <IonCol size="12" sizeMd="6">
          <IonCard style={{ marginBottom: "1em" }}>
            <IonCardContent>
              <div>
                <p style={{ color: "black" }}>ชนิดของยานพาหนะ</p>
                <div style={{}}>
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
                          <td className="td_right" style={{ fontWeight: "bold", fontSize: "1.1em" }}>
                            {(car.percent || 0).toFixed(2)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </IonCardContent>
          </IonCard>
        </IonCol>
        <IonCol size="12" sizeMd="6">
          <IonCard style={{ marginBottom: "1em" }}>
            <IonCardContent>
              <div>
                <p style={{ color: "black" }}>จำนวนการแจ้งเตือนรถ</p>
                <IonGrid>
                  {_.map(groupAlert, (alert: any, index) => {
                    return (
                      <IonRow key={index}>
                        <IonCol size="7" className="ion-text-start ion-align-self-center">
                          <span style={{ color: "black" }}>{alert.label}</span>
                        </IonCol>
                        <IonCol size="5" style={{ textAlign: "end" }}>
                          <IonText style={{ lineHeight: "1.3em" }}>
                            <span style={{ fontSize: "32px", color: alert.color, fontWeight: "bold" }}>{alert.amount.toLocaleString("th-TH")}</span>

                            <small style={{ fontSize: "10px" }}> ครั้ง</small>
                          </IonText>
                        </IonCol>
                      </IonRow>
                    );
                  })}
                  {/* <IonCol key={0}>
                  <h1 style={{ fontSize: "72px", top: "1%", position: "relative", margin: ".5em 0" }}>
                    <p>แบล็คลิสต์</p>
                    <IonText color="danger">
                      <span id="dashboardAmountAlert">{resultData.amountalert}</span>
                      <br />
                      <div style={{ fontSize: "20px" }}> ครั้ง</div>
                    </IonText>
                  </h1>
                </IonCol>
                <IonCol>
                  <h1 style={{ fontSize: "72px", top: "1%", position: "relative", margin: ".5em 0" }}>
                    <p>เฝ้าระวัง</p>
                    <IonText color="warning">
                      <span id="dashboardAmountAlert">{resultData.amountwatch}</span>
                      <br />
                      <div style={{ fontSize: "20px" }}> ครั้ง</div>
                    </IonText>
                  </h1>
                </IonCol> */}
                </IonGrid>
                <div></div>
              </div>
            </IonCardContent>
          </IonCard>
        </IonCol>
      </IonRow>
    </div>
  );
};

export default DashboardContainer;
