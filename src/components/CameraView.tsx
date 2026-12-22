import { ScreenOrientation } from "@capacitor/screen-orientation";
import { StatusBar } from "@capacitor/status-bar";
import { CameraPreview } from "@capacitor-community/camera-preview";
import { IonButton, useIonToast } from "@ionic/react";
import { useEffect, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

let camTimeout: any = null;
// let model: any = null;

function CameraView({ output }: any): any {
  // async function capturePhotoAndConvertToText(): Promise<void> {
  //   const photo = await CameraPreview.captureSample({
  //     quality: 90,
  //   });
  //   // output(photo.value);

  //   //const data: TextDetections = await Ocr.detectText({ filename: `${photo}` });

  //   // for (let detection of data.textDetections) {
  //   //   console.log(detection.text);
  //   // }
  // }

  const greenSize = 512;

  const [bg, setBg] = useState(true);

  //const [tempImg, setTempImg] = useState("");

  // const imageRef = useRef<HTMLImageElement>(null);

  //const [detectObj, setDetectObj] = useState<any>([]);

  const [isCam, setIsCam] = useState<any>(false);

  const [toast] = useIonToast();

  async function captureCamera() {
    // const photo = await CameraPreview.capture({ quality: 95, height: 1080, width: 1920 });
    const photo = await CameraPreview.capture({ quality: 95 });
    setBg(true);
    output(photo.value);
  }

  // const detectImage = async () => {
  //   console.log({ model, imageRef });
  //   if (!model || !imageRef.current) return;

  //   try {
  //     const img = imageRef.current;
  //     const predictions: any[] = await model.detect(img);

  //     console.log(JSON.stringify({ predictions }));
  //     setDetectObj((predictions ?? []).filter((p) => ["car", "motorcycle", "bus", "truck"].includes(p.class)));
  //   } catch (error) {
  //     console.log(JSON.stringify({ error }));
  //   }

  //   // Draw bounding boxes
  //   // drawPredictions(predictions, img);
  // };

  // async function detectFrame() {
  //   try {
  //     const tempImage = await CameraPreview.captureSample({ quality: 85 });
  //     setTempImg("data:image/jpeg;base64," + tempImage.value);

  //     setTimeout(() => {
  //       detectImage();
  //     }, 50);
  //   } catch (error) {
  //     console.warn("DETECT: ", error);
  //   } finally {
  //     // camTimeout = setTimeout(() => {
  //     //   detectFrame();
  //     // }, 1000);
  //   }
  // }

  useEffect(() => {
    // setIsCam(false);
    // let modelMounted = true;
    StatusBar.hide();
    ScreenOrientation.lock({ orientation: "landscape" })
      .then(() => {
        setTimeout(() => {
          CameraPreview.start({
            parent: "cameraPreview",
            position: "rear",
            toBack: true,
            rotateWhenOrientationChanged: true,
            enableHighResolution: true,
            enableZoom: true,
            lockAndroidOrientation: false,
          }).then(async () => {
            setBg(false);
            setIsCam(true);
            // const modelLoad = await cocoSsd.load();
            // toast({message:"Model Loaded.", duration: 1000, color: "success"})
            // if (modelMounted) model = modelLoad;
            camTimeout = setInterval(() => {
              // detectFrame();
            }, 1000);
          });
        }, 1000);
      })
      .catch(() => {
        toast({ message: "Camera Error", duration: 1000, color: "danger" });
      });
    return () => {
      // modelMounted = false;
      // model = null;
      if (camTimeout) clearInterval(camTimeout);
      CameraPreview.stop().then(() => {
        setBg(true);
        ScreenOrientation.lock({ orientation: "portrait" }).then(() => {
          setTimeout(() => {
            ScreenOrientation.unlock();
            StatusBar.show();
          }, 500);
        });
      });

    };
  }, []);

  return (
    <div id="cameraPreview" style={{ width: "100%", height: "100%", background: bg ? "white" : "transparent", position: "relative", overflow: "hidden" }}>
      {isCam && (
        <>
          <div style={{ position: "fixed", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}>
            <div
              style={{
                width: greenSize + "px",
                height: Math.round(greenSize * 0.5625) + "px",
                border: "2px solid #00FF00",
                // background: detectObj.length > 0 ? "rgba(0,255,0,0.1)" : "transparent",
              }}
            ></div>
            <div style={{ color: "#00FF00", textAlign: "center" }}>โปรดถ่ายภาพรถให้อยู่ในกรอบ</div>
          </div>

          {/* <div style={{ position: "fixed", bottom: 0, left: 0, opacity: 0 }}>
            <img src={tempImg} style={{ width: "100px", height: "100px" }} ref={imageRef}></img>
          </div> */}

          {/* {detectObj.map((obj: any) => {
            const [x, y, width, height] = obj.bbox;
            return (
              <div
                style={{
                  position: "fixed",
                  top: y + "%",
                  left: x + "%",
                  width: width + "%",
                  height: height + "%",
                  border: "1px solid #FFFF00",
                }}
              ></div>
            );
          })} */}

          <div style={{ position: "fixed", bottom: 0, width: "auto", padding: "1.25em", right: 0 }}>
            <IonButton
              expand="block"
              size="large"
              color="success"
              onClick={() => {
                captureCamera();
              }}
            // disabled={detectObj.length === 0}
            >
              ถ่ายภาพ
            </IonButton>
          </div>
        </>
      )}
      {!isCam && (
        <div style={{ position: "fixed", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}>
          <div style={{ color: "#000000", textAlign: "center" }}>Loading Camera...</div>
        </div>
      )}
    </div>
  );
}

export default CameraView;
