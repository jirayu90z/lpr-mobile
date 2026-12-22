import axios from "axios";
import ExifReader from "exifreader";
import piexif from "piexifjs";

import { getUserId, getAuthToken } from "./auth";
import { getKeycloakToken } from "./keycloak";
import { getPortEngine, getServerEngine, getApiKeyEngine } from "./server";

const authToken = "d012e71b40dc4c47bfc65fd5768f0b49";

function formDataToJson(formData: any) {
  const jsonObject: any = {};
  formData.forEach((value: any, key: number) => {
    // Handle multiple values for the same key (e.g., checkboxes)
    if (jsonObject[key]) {
      jsonObject[key] = [].concat(jsonObject[key], value);
    } else {
      jsonObject[key] = value;
    }
  });
  return JSON.stringify(jsonObject);
}

export const predictPlate = async (imgBase64String: any, lat: any, lon: any): Promise<any> => {
  const blob = await (await fetch(imgBase64String)).blob();
  const timestamp = new Date().getTime().toString();
  const filename = "image_" + timestamp + ".jpg";
  const file = new File([blob], filename, { type: "image/jpeg" });

  // const req = {
  //   path: "/input-images/" + filename,
  //   source_id: "foo",
  // };

  const formData = new FormData();
  formData.append("file", file);
  formData.append("source_id", "foo");
  formData.append("timeout_sec", "30");
  formData.append("latlong", `${lat},${lon}`);

  const api = axios.create({
    baseURL: getServerEngine() + ":" + getPortEngine(),
    headers: { 
      Authorization: `Bearer ${getKeycloakToken() || ""}`,
      "X-API-Key": getApiKeyEngine() || "",
    },
    responseType: "json",
    // timeout: 180000,
  });
  // return api.postForm("/upload/", formData);
  return api.postForm("/send_and_wait", formData);
};

// export const uploadPlate = async (imgBase64String: any, lat: any, lon: any) => {
//   const blob = await (await fetch(imgBase64String)).blob();
//   const timestamp = new Date().getTime().toString();
//   const file = new File([blob], "image_" + timestamp + ".jpg", { type: "image/jpeg" });

//   const formData = new FormData();
//   formData.append("file", file);
//   // formData.append("api", authToken || "");
//   formData.append("lat", lat);
//   formData.append("lon", lon);
//   const api = axios.create({
//     baseURL: getServerEngine() + ":" + getPortEngine(),
//     headers: { Authorization: `Bearer ${getKeycloakToken() || ""}` },
//     responseType: "json",
//     // timeout: 180000,
//   });
//   return api.postForm("/upload/", formData);
// };

export const submitPlate = (data: any): Promise<any> => {
  const formData = new FormData();
  // formData.append("img_file", data.imgPath);
  formData.append("plate_number", data.plateNo);
  formData.append("province", data.province);
  formData.append("carType", data.carType ?? "");
  formData.append("carColor", data.carColor ?? "");
  formData.append("carMake", data.carBrand ?? "");
  formData.append("plateType", data.plateType ?? "");
  // formData.append("api", authToken || "");
  const api = axios.create({
    baseURL: getServerEngine() + ":" + getPortEngine(),
    headers: { 
      Authorization: `Bearer ${getAuthToken() || ""}`,
      "X-API-Key": getApiKeyEngine() || "",
    },
    responseType: "json",
  });
  return api.postForm(`/addES`, formData);
};

export const getGeoPhoto = async (imgBase64String: any): Promise<any> => {
  const buffer = await (await fetch(imgBase64String)).arrayBuffer();
  const exif = await ExifReader.load(buffer, { expanded: true, async: true, includeUnknown: true });
  console.log("exif: ", JSON.stringify(exif.gps));
  // alert(JSON.stringify(exif.gps))
  return {
    GPSLatitude: exif.gps?.Latitude || 0,
    GPSLongitude: exif.gps?.Longitude || 0,
  };
};

export const addExifLocation = async (imageDataUrl: string, latitude: any, longitude: any): Promise<string> => {
  // const buffer = await (await fetch(imageUrl)).arrayBuffer();
  latitude = parseFloat(latitude);
  longitude = parseFloat(longitude);
  // Convert GPS coordinates to EXIF format
  const latitudeRef = latitude >= 0 ? "N" : "S";
  const longitudeRef = longitude >= 0 ? "E" : "W";
  const latitudeAbs = Math.abs(latitude);
  const longitudeAbs = Math.abs(longitude);

  const latitudeDegrees = Math.floor(latitudeAbs);
  const latitudeMinutes = Math.floor((latitudeAbs - latitudeDegrees) * 60);
  const latitudeSeconds = (latitudeAbs - latitudeDegrees - latitudeMinutes / 60) * 3600;

  const longitudeDegrees = Math.floor(longitudeAbs);
  const longitudeMinutes = Math.floor((longitudeAbs - longitudeDegrees) * 60);
  const longitudeSeconds = (longitudeAbs - longitudeDegrees - longitudeMinutes / 60) * 3600;

  // Create EXIF data
  const exifObj: any = {
    "0th": {},
    Exif: {},
    GPS: {
      [piexif.GPSIFD.GPSLatitudeRef]: latitudeRef,
      [piexif.GPSIFD.GPSLatitude]: [
        [latitudeDegrees, 1],
        [latitudeMinutes, 1],
        [latitudeSeconds * 1000, 1000],
      ],
      [piexif.GPSIFD.GPSLongitudeRef]: longitudeRef,
      [piexif.GPSIFD.GPSLongitude]: [
        [longitudeDegrees, 1],
        [longitudeMinutes, 1],
        [longitudeSeconds * 1000, 1000],
      ],
    },
    "1st": {},
    thumbnail: null,
  };

  // Convert EXIF object to binary string
  const exifBinary = piexif.dump(exifObj);

  // Insert EXIF data into the image
  const newImageDataUrl = piexif.insert(exifBinary, imageDataUrl);

  return newImageDataUrl;
};
