import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonToast,
  IonRow,
  IonCol,
  IonBackButton,
} from "@ionic/react";
import moment from "moment";
// import { InputText } from "primereact/inputtext";
import { Calendar } from "primereact/calendar";
import { Card } from "primereact/card";
import { MultiSelect } from "primereact/multiselect";
import { useEffect, useState } from "react";

import { getReportTransaction, getReportTransactionGeneration, getReportTransactionProgress, processPdfExport } from "../apis/export";
import { getSites } from "../apis/masterdata";
// import { Root, CurrentPage, ZoomOut, ZoomIn, Viewport, Pages, Page, CanvasLayer, TextLayer, AnnotationLayer } from "@fileforge/pdfreader";
// import "pdfjs-dist/web/pdf_viewer.css";
import { getServer } from "../apis/server";

const Reader = ({ fileURL }: { fileURL: string }) => {
  return null;
};

let sizeReportTransaction: any = null;
let processReportId = "";

const ButtonReport: React.FC<any> = ({ type, calcDateReport, exportReport, disableButton }: any) => (
    <>
      <IonRow style={{ marginTop: "1em" }}>
        <IonCol size="3">
          <IonButton color="light" expand="block" size="small" onClick={() => calcDateReport(type, 1)}>
            1 วัน
          </IonButton>
        </IonCol>
        <IonCol size="3">
          <IonButton color="light" expand="block" size="small" onClick={() => calcDateReport(type, 3)}>
            3 วัน
          </IonButton>
        </IonCol>
        <IonCol size="3">
          <IonButton color="light" expand="block" size="small" onClick={() => calcDateReport(type, 7)}>
            7 วัน
          </IonButton>
        </IonCol>
        <IonCol size="3">
          <IonButton color="light" expand="block" size="small" onClick={() => calcDateReport(type, 30)}>
            30 วัน
          </IonButton>
        </IonCol>
      </IonRow>
      <IonRow>
        <IonCol size="12">
          <IonButton color="danger" expand="block" onClick={() => exportReport(type)} disabled={disableButton}>
            ส่งออก PDF
          </IonButton>
        </IonCol>
      </IonRow>
    </>
  );

const ReportPage: React.FC = () => {
  const [selectedCities, setSelectedCities] = useState([]);
  const [allGate, setAllGate] = useState([]);

  const [date1Start, setDate1Start] = useState(null);
  const [date1End, setDate1End] = useState(null);

  const [date2Start, setDate2Start] = useState(null);
  const [date2End, setDate2End] = useState(null);

  const [date3Start, setDate3Start] = useState(null);
  const [date3End, setDate3End] = useState(null);

  const [isToast, setIsToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastColor, setToastColor] = useState("primary");

  const [isToastReport, setIsToastReport] = useState(false);
  const [toastMessageReport, setToastMessageReport] = useState("");

  const [pdfUrl, setPdfUrl] = useState("");

  // const [progressReport, setProgressReport] = useState({
  //   percent: 0,
  //   time: "00:00:00",
  // });

  const [disableButton, setDisableButton] = useState(false);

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

  const calcDateReport = (type: string, day: number) => {
    const nowDate: any = moment().set({ hour: 0, minute: 0, second: 0, millisecond: 0 }).subtract(1, "second").toDate();
    const startDate: any = moment().subtract(day, "days").set({ hour: 0, minute: 0, second: 0, millisecond: 0 }).toDate();

    switch (type) {
      case "1":
        setDate1Start(startDate);
        setDate1End(nowDate);
        break;
      case "2":
        setDate2Start(startDate);
        setDate2End(nowDate);
        break;
      case "3":
        setDate3Start(startDate);
        setDate3End(nowDate);
        break;

      default:
        break;
    }
  };

  function downloadTranactionFile() {
    const url = `${getServer()}/libs/output/report-transaction-${processReportId}.pdf`;
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("target", "_blank");
    link.setAttribute("download", "report_transaction.pdf");
    link.click();
  }

  async function progressReportTranaction(file: string) {
    try {
      const res = await getReportTransactionProgress(file);
      if (res.status === 200) {
        const json = res.data;
        if (sizeReportTransaction !== null) {
          const size: number = json.size ?? 0;
          const percent: number = sizeReportTransaction===0 ? 0 : (size / sizeReportTransaction) * 100
          setToastMessageReport(`กำลังประมวลผลรายงาน (${percent.toFixed(2)}%) ...`);
        }

        if (json.complete === false) {
          setTimeout(() => {
            progressReportTranaction(file);
          }, 1500);
        } else {
          setDisableButton(false);
          setToastMessageReport(`กำลังประมวลผลรายงาน (100.00%) ...`);
          setTimeout(() => {
            downloadTranactionFile();
            setIsToastReport(false);
            sizeReportTransaction = null;
            setIsToast(true);
            setToastMessage("ออกรายงานสำเร็จ");
            setToastColor("success");
          }, 500);
        }
      }
    } catch {
      console.log("Error progressReportTranaction");
    }
  }

  

  const exportReport = (type: string) => {
    switch (type) {
      case "1":
        if (date1Start && date1End) {
          const dateFrom = moment(date1Start).format("YYYY-MM-DD HH:mm");
          const dateTo = moment(date1End).format("YYYY-MM-DD HH:mm");
          const ckpt = selectedCities.map((c: any) => c.code).join(",");
          const input = { dateFrom, dateTo, ckpt };

          try {
            setIsToastReport(true);
            setToastMessageReport("กำลังประมวลผลรายงาน ...");
            setDisableButton(true);
            getReportTransaction(input)
              .then((res) => {
                if (res.status === 200) {
                  const d = res.data;
                  sizeReportTransaction = d[0].size;
                  setToastMessageReport(`กำลังประมวลผลรายงาน (0.00%) ...`);
                  const input = { dateFrom, dateTo, size: d[0].size, file: d[0].path };
                  getReportTransactionGeneration(input)
                    .then((res) => {
                      if (res.status === 200) {
                        processReportId = res.data.progressId;
                        progressReportTranaction(res.data?.progressTextFile);
                      }
                    })
                    .catch((e) => {
                      throw new Error(e);
                    });
                }
              })
              .catch((e) => {
                throw new Error(e);
              });
          } catch {
            setIsToastReport(false);
            setDisableButton(false);
          }
        } else {
          setIsToast(true);
          setToastMessage("กรุณาเลือกช่วงเวลาการออกรายงาน");
          setToastColor("warning");
        }
        break;
      case "2":
        if (date2Start && date2End) {
          processPdfExport("transaction", [])
            .then((url: any) => {
              setPdfUrl(url);
              // setIsToast(true);
              // setToastMessage("ออกรายงานสำเร็จ");
            })
            .catch(() => {});
        } else {
          setIsToast(true);
          setToastMessage("กรุณาเลือกช่วงเวลาการออกรายงาน");
          setToastColor("warning");
        }
        break;
      case "3":
        if (date3Start && date3End) {
          processPdfExport("transaction", [])
            .then((url: any) => {
              setPdfUrl(url);
              // setIsToast(true);
              // setToastMessage("ออกรายงานสำเร็จ");
            })
            .catch(() => {});
        } else {
          setIsToast(true);
          setToastMessage("กรุณาเลือกช่วงเวลาการออกรายงาน");
          setToastColor("warning");
        }
        break;

      default:
        break;
    }
  };


  
  

  return (
    <>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar color="tertiary">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/main"></IonBackButton>
            </IonButtons>
            <IonTitle className="ion-text-center">Report</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen>
          <IonHeader collapse="condense">
            <IonToolbar>
              <IonTitle size="large">รายงาน</IonTitle>
            </IonToolbar>
          </IonHeader>

          <Card style={{ margin: ".75em" }}>
            <h3 className="ion-text-center">รายงานรถที่ตรวจพบ</h3>
            <h6>จุดที่พบ</h6>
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
            <h6>ตั้งแต่</h6>
            <Calendar
              value={date1Start}
              onChange={(e: any) => setDate1Start(e.value)}
              style={{ width: "100%" }}
              showTime
              hourFormat="24"
              dateFormat="dd/mm/yy"
            />
            <h6>จนถึง</h6>
            <Calendar value={date1End} onChange={(e: any) => setDate1End(e.value)} style={{ width: "100%" }} showTime hourFormat="24" dateFormat="dd/mm/yy" />
            <ButtonReport type="1" calcDateReport={calcDateReport} exportReport={exportReport} disableButton={disableButton} />
          </Card>

          <Card style={{ margin: ".75em" }}>
            <h3 className="ion-text-center">รายงานสรุปจำนวนรถที่พบ</h3>

            <h6>ตั้งแต่</h6>
            <Calendar
              value={date2Start}
              onChange={(e: any) => setDate2Start(e.value)}
              style={{ width: "100%" }}
              showTime
              hourFormat="24"
              dateFormat="dd/mm/yy"
            />
            <h6>จนถึง</h6>
            <Calendar value={date2End} onChange={(e: any) => setDate2End(e.value)} style={{ width: "100%" }} showTime hourFormat="24" dateFormat="dd/mm/yy" />
            <ButtonReport type="2" calcDateReport={calcDateReport} exportReport={exportReport} disableButton={disableButton} />
          </Card>

          <Card style={{ margin: ".75em" }}>
            <h3 className="ion-text-center">รายงานการแจ้งเตือนรถเฝ้าระวัง</h3>

            <h6>ตั้งแต่</h6>
            <Calendar
              value={date3Start}
              onChange={(e: any) => setDate3Start(e.value)}
              style={{ width: "100%" }}
              showTime
              hourFormat="24"
              dateFormat="dd/mm/yy"
            />
            <h6>จนถึง</h6>
            <Calendar value={date3End} onChange={(e: any) => setDate3End(e.value)} style={{ width: "100%" }} showTime hourFormat="24" dateFormat="dd/mm/yy" />
            <ButtonReport type="3" calcDateReport={calcDateReport} exportReport={exportReport} disableButton={disableButton} />
          </Card>
          {pdfUrl && (
            <div style={{ width: "100vw", height: "100vh", background: "white", overflow: "auto" }}>
              <Reader fileURL={pdfUrl} />
            </div>
          )}
          <IonToast isOpen={isToast} message={toastMessage} onDidDismiss={() => setIsToast(false)} duration={3500} color={toastColor}></IonToast>
          <IonToast isOpen={isToastReport} message={toastMessageReport}></IonToast>
        </IonContent>
        {/* <IonFooter>
          <TabMenu />
        </IonFooter> */}
      </IonPage>
    </>
  );
};

export default ReportPage;
