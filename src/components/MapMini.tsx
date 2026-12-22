import _ from "lodash";
import { Map, View, Feature, } from "ol";
import { Point } from "ol/geom";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import { fromLonLat } from "ol/proj";
import OSM from "ol/source/OSM";
import VectorSource from "ol/source/Vector";
import { Text, Fill, Stroke } from "ol/style";
import Icon from "ol/style/Icon";
import Style from "ol/style/Style";
import { useEffect } from "react";

import "ol/ol.css";


import "../css/OpenLayer.css";


import { getServer } from "../apis/server";

let mapOlGlobal: any;
//let animateMarker: any;

function MapMini({ marker }: any): any {
  const OSMapUrl = getServer() + ":" + import.meta.env.VITE_OSMAP_PORT;

  function computeCctvStyle(feature: any) {
    return new Style({
      image: new Icon({
        anchor: [0.5, 1],
        anchorXUnits: "fraction",
        anchorYUnits: "fraction",
        src: "/img/point.png",
      }),
      text: new Text({
        font: "12px helvetica,sans-serif",
        text: feature.get("name"),
        fill: new Fill({
          color: "#000",
        }),
        stroke: new Stroke({
          color: "#fff",
          width: 2,
        }),
        offsetX: 10,
      }),
    });
  }

  function add_map_point_cctv(lat: string, lng: string, text: string, num: string) {
    const feat = new Feature({
      geometry: new Point(fromLonLat([parseFloat(lng), parseFloat(lat)])),
      text: text,
      name: num.toString(),
    });
    const style = computeCctvStyle(feat);
    feat.setStyle(style);
    const vectorLayer = new VectorLayer({
      source: new VectorSource({
        features: [feat],
      }),
    });
    mapOlGlobal.addLayer(vectorLayer);
  }


  useEffect(() => {
    setTimeout(() => {
      const osmLayer = new TileLayer({
        source: new OSM({
          url: `${OSMapUrl}/tile/{z}/{x}/{y}.png`,
        }),
      });

      let lonLatDefault = marker;
      lonLatDefault = _.split(lonLatDefault, ",");
      // console.log(lonLatDefault);

      const defaultLon = _.toNumber(lonLatDefault[1]);
      const defaultLat = _.toNumber(lonLatDefault[0]);

      const mapOl: any = new Map({
        target: "map-ol-mini",
        layers: [osmLayer],
        view: new View({
          center: fromLonLat([defaultLon, defaultLat]),
          zoom: 12,
        }),
      });
      mapOlGlobal = mapOl;

      console.log([defaultLon, defaultLat]);

      mapOl.on("pointermove", function (evt: any) {
        const hit = mapOl.forEachFeatureAtPixel(evt.pixel, function () {
          return true;
        });
        if (hit) {
          mapOl.getTargetElement().style.cursor = "pointer";
        } else {
          mapOl.getTargetElement().style.cursor = "";
        }
      });

      add_map_point_cctv(lonLatDefault[0], lonLatDefault[1], "", "");
    }, 100);

    return () => mapOlGlobal.setTarget(null);
  }, []);



  return (
    <>
      <div style={{ height: "200px", width: "100%" }} id="map-ol-mini" className="map-container" />
      {/* <div id="popup" className="ol-popup">
        <a href="#" id="popup-closer" className="ol-popup-closer"></a>
        <div id="popup-content" className="popup-content"></div>
      </div> */}
    </>
  );
}

export default MapMini;
