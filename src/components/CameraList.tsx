import { IonBadge, IonButton, IonItem, IonList, IonSearchbar } from "@ionic/react";
import "../css/ExploreContainer.css";
import { useState, useEffect } from "react";
import ViewVideo from "./ViewVideo";
import { getCameras, urlCamera } from "../apis/camera";
import { IonIcon } from "@ionic/react";
import { videocam } from "ionicons/icons";

interface ContainerProps {}

const CameraList: React.FC<ContainerProps> = () => {
  // const data = ["กล้อง Gate 1", "กล้อง Gate 2", "กล้อง Gate 3"];
  const [results, setResults] = useState([]);
  const [currentId, setCurrentId] = useState("");
  const [video, setVideo] = useState(true);
  const [cameraUrl, setCameraUrl] = useState("");

  useEffect(() => {
    const runCamera = () => {
      getCameras()
        .then((res) => {
          if (res.status === 200) {
            const d = res.data;
            const arr = d.map((c: any) => ({
              name: c.name,
              id: c.mid,
              stream: c.streamsSortedByType,
              status: c.status,
              image: ``,
            }));
            setResults(arr);
            console.log(arr);
          } else {
          }
        })
        .catch((err) => {
          console.log(err);
        });
    };

    runCamera();
    const runInterval = setInterval(() => {
      runCamera();
    }, 10000);

    return () => {
      clearInterval(runInterval);
    };
  }, []);

  // const handleInput = (ev: Event) => {
  //   let query = "";
  //   const target = ev.target as HTMLIonSearchbarElement;
  //   if (target) query = target.value!.toLowerCase();

  //   setResults(data.filter((d) => d.name.toLowerCase().indexOf(query) > -1));
  // };

  function navigateCamera(mid: string) {
    setVideo(false);
    setCurrentId(mid);
    setTimeout(() => {
      // setCameraUrl(urlCamera(mid));
      setCameraUrl(`https://poc-server.kepha-it.xyz:25000/video-test-lpr/1.mp4`);
      setVideo(true);
    }, 200);
  }

  return (
    <div>
      <IonList style={{}}>
        {results.map((result: any, i) => (
          <IonItem
            button={true}
            key={i}
            onClick={() => navigateCamera(result.id)}
            color={result.id === currentId ? "" : ""}
          >
            <IonIcon icon={videocam}></IonIcon>&nbsp;{result.name}
            <IonBadge slot="end" color={result.status === "Died" ? "danger" : "success"}>
              {result.status}
            </IonBadge>
          </IonItem>
        ))}
      </IonList>
    </div>
  );
};

export default CameraList;
