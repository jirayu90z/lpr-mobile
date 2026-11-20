import { useState, useEffect, useRef } from "react";
import { Map, View, Feature, Overlay } from "ol";
import { MultiLineString, Point } from "ol/geom";
import { fromLonLat } from "ol/proj";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import "ol/ol.css";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import Style from "ol/style/Style";
import Icon from "ol/style/Icon";
import { Text, Fill, Stroke } from "ol/style";
import { Projection } from "ol/proj";
import "../css/OpenLayer.css";
import { getRouting } from "../apis/map";
import _ from "lodash";
import { getServer } from "../apis/server";
import { getMapConfig } from "../apis/map";
import { getCctvImage } from "../apis/alldata";

let mapOlGlobal: any;
let animateMarker: any;

function getDefaultLatLon() {
  const defaultLatLon = JSON.parse(getMapConfig());

  let output: any = {};
  if (defaultLatLon) {
    // console.log(defaultLatLon.input);
    const lat = _.find(defaultLatLon.input, (i) => i.name === "default_lat")?.value ?? "";
    const lon = _.find(defaultLatLon.input, (i) => i.name === "default_long")?.value ?? "";
    output["zoom"] = _.find(defaultLatLon.input, (i) => i.name === "default_zoom")?.value ?? "";
    output["lonlat"] = `${lon},${lat}`;
  }

  // console.log({ output });

  return output;
}

function MapComponent({ marker }: any) {
  const OSMapUrl = getServer() + ":" + import.meta.env.VITE_OSMAP_PORT;

  function getRealtimeCctvImage(ip: string) {
    getCctvImage(ip).then(res => {
      if (res.data) {
        document.querySelector("#real-time-cctv")?.setAttribute("src", "data:image/jpeg;base64," + res.data.image)
      }
    })
  }
  useEffect(() => {
    const containerPopup: any = document.getElementById("popup");
    const contentPopup: any = document.getElementById("popup-content");
    const closerPopup: any = document.getElementById("popup-closer");

    const osmLayer = new TileLayer({
      source: new OSM({
        url: OSMapUrl.includes("1.1.1.1") ?  "https://tile.openstreetmap.org/{z}/{x}/{y}.png" : `${OSMapUrl}/tile/{z}/{x}/{y}.png`,
      }),
    });
    const overlay = new Overlay({
      element: containerPopup,
      autoPan: {
        animation: {
          duration: 250,
        },
      },
    });

    const confLonLat = getDefaultLatLon();
    // console.log({confLonLat})
    let lonLatDefault = confLonLat?.lonlat ?? import.meta.env.VITE_MAP_LONGLAT_DEFAULT;
    lonLatDefault = _.split(lonLatDefault, ",");
   
    const defaultLon = _.toNumber(lonLatDefault[0]);
    const defaultLat = _.toNumber(lonLatDefault[1]);

    const mapOl: any = new Map({
      target: "map-ol",
      layers: [osmLayer],
      overlays: [overlay],
      view: new View({
        center: fromLonLat([defaultLon, defaultLat]),
        zoom: confLonLat?.zoom ?? import.meta.env.VITE_MAP_ZOOM_DEFAULT,
      }),
    });
    mapOlGlobal = mapOl;

    if (closerPopup) {
      closerPopup.onclick = function () {
        overlay.setPosition(undefined);
        closerPopup.blur();
        return false;
      };
    }

    mapOl.on("singleclick", function (evt: any) {
      var features: any = [];
      mapOl.forEachFeatureAtPixel(evt.pixel, function (feature: any) {
        features.push(feature);
      });

      var feature = null;
      // console.log("feats", features);
      for (let i = 0; i < features.length; i++)
        if (features[i].get("name") != "MultiLine" && features[i].get("name") != "numbg") {
          feature = features[i];
          break;
        }

      if (feature) {
        const coordinate = evt.coordinate;
        const props = feature.getProperties();
        const text = props.text;
        const ip = props.ipaddress;
        let html = "<p>" + text + "</p>";
        html += `<img id="real-time-cctv" src="http://${ip}/1.mp4" style="width:100%" onError="this.src = '/img/loadplate.jpg'">
      
          </img>`;
        contentPopup.innerHTML = html;
        overlay.setPosition(coordinate);
        getRealtimeCctvImage(ip);
      }
    });

    mapOl.on("pointermove", function (evt: any) {
      var hit = mapOl.forEachFeatureAtPixel(evt.pixel, function () {
        return true;
      });
      if (hit) {
        mapOl.getTargetElement().style.cursor = "pointer";
      } else {
        mapOl.getTargetElement().style.cursor = "";
      }
    });

    return () => mapOl.setTarget(null);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      if (marker) {
        marker.forEach((m: any) => {
          const location = m.geolocation.split(",");
          const lat = location[0] || "";
          const long = location[1] || "";
          const name = `${m.cctv_name}`;
          const ip = m.ipaddress;
          add_map_point_cctv(lat, long, name, "", ip);
        });
      }
    }, 100);
  }, [marker]);

  useEffect(() => {
    setTimeout(() => {
      const routeStart = "100.54,13.70";
      const routeEnd = "100.55,13.75";
      getRouting(routeStart, routeEnd).then((res) => {
        if (res.status === 200) {
          const d = res.data;

          const the_obj = d.map((x: any) => [x[1], x[0]]);
          // console.log(the_obj);
          //add_map_multiline(the_obj, "100");
          //animate_route(the_obj);
        }
      });
    }, 200);
  }, []);

  function computeCctvStyle(feature: any) {
    return new Style({
      image: new Icon({
        anchor: [0.5, 0.9],
        anchorXUnits: "fraction",
        anchorYUnits: "fraction",
        // src: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/RedDot.svg',
        src: "/img/cctv.png",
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

  function computeFeatureStyle(feature: any) {
    return new Style({
      image: new Icon({
        anchor: [0.5, 0.5],
        anchorXUnits: "fraction",
        anchorYUnits: "fraction",
        src: "https://upload.wikimedia.org/wikipedia/commons/e/ec/RedDot.svg",
        // src: "/libs/js/whiteCircle_.svg",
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

  function add_map_point_cctv(lat: string, lng: string, text: string, num: string, ip: string) {
    var feat = new Feature({
      geometry: new Point(fromLonLat([parseFloat(lng), parseFloat(lat)])),
      text: text,
      name: num.toString(),
      ipaddress: ip,
    });
    var style = computeCctvStyle(feat);
    feat.setStyle(style);
    var vectorLayer = new VectorLayer({
      source: new VectorSource({
        features: [feat],
      }),
    });
    mapOlGlobal.addLayer(vectorLayer);
  }

  function add_map_point(lat: string, lng: string, text: string, num: string) {
    var feat = new Feature({
      geometry: new Point(fromLonLat([parseFloat(lng), parseFloat(lat)])),
      text: text,
      name: num.toString(),
    });
    var style = computeFeatureStyle(feat);
    feat.setStyle(style);
    var vectorLayer = new VectorLayer({
      source: new VectorSource({
        features: [feat],
      }),
    });
    mapOlGlobal.addLayer(vectorLayer);
    // dot_layers.push(vectorLayer);
  }

  function add_map_multiline(llarray: any, idx: any) {
    console.log("add_map_multiline");
    var coordinates: any = [];
    for (let i = 0; i < llarray.length - 1; i++) {
      coordinates.push([
        fromLonLat([parseFloat(llarray[i][1]), parseFloat(llarray[i][0])]),
        fromLonLat([parseFloat(llarray[i + 1][1]), parseFloat(llarray[i + 1][0])]),
      ]);
    }

    var layerLines = new VectorLayer({
      source: new VectorSource({
        features: [
          new Feature({
            geometry: new MultiLineString(coordinates),
            name: "MultiLine",
          }),
        ],
      }),
      style: new Style({
        stroke: new Stroke({
          color: "#4285F4",
          width: 5,
        }),
      }),
    });
    var layerLinesE = new VectorLayer({
      source: new VectorSource({
        features: [
          new Feature({
            geometry: new MultiLineString(coordinates),
            name: "MultiLine",
          }),
        ],
      }),
      style: new Style({
        stroke: new Stroke({
          color: "#21427A",
          width: 7,
        }),
      }),
    });

    //map.addLayer(layerLines);
    mapOlGlobal.addLayer(layerLinesE);
    mapOlGlobal.addLayer(layerLines);
    //line_layers.push(layerLinesE);
    //line_layers.push(layerLines);
  }

  function animate_route(lines: any) {
    console.log("animate_map_multiline");
    var coordinates: any = [];
    for (let i = 0; i < lines.length; i++) {
      coordinates.push(fromLonLat([parseFloat(lines[i][1]), parseFloat(lines[i][0])]));
    }

    var feat = new Feature({
      geometry: new Point(coordinates[0]),
      text: "",
      name: "",
    });
    var style = computeFeatureStyle(feat);
    feat.setStyle(style);
    var anivectorLayer = new VectorLayer({
      source: new VectorSource({
        features: [feat],
      }),
    });
    mapOlGlobal.addLayer(anivectorLayer);

    let index = 0;
    let indexAll = coordinates.length;
    const timeSpeed = 25;

    function animate_marker(coord: any) {
      if (index < indexAll) {
        feat.setGeometry(new Point(coord));
        setTimeout(() => {
          animate_marker(coordinates[++index]);
        }, timeSpeed);
      }
    }

    animate_marker(coordinates[index]);
  }

  return (
    <>
      <div style={{ height: "100%", width: "100%" }} id="map-ol" className="map-container" />
      <div id="popup" className="ol-popup">
        <a href="#" id="popup-closer" className="ol-popup-closer"></a>
        <div id="popup-content" className="popup-content"></div>
      </div>
    </>
  );
}

export default MapComponent;
