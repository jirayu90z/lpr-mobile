import { Canvas, FabricImage, IText } from "fabric";
import _ from "lodash";

let canvasBlacklist: Canvas = undefined as unknown as Canvas;

type CarTypeStyle = {
  x: number;
  y: number;
  imgsrc: string;
  scale: number;
};

export const generateCarImage = async (carType: string, plateNumber: string, province: string): Promise<string> => {
  if (canvasBlacklist) {
    canvasBlacklist.dispose();
  }

  canvasBlacklist = new Canvas("blacklist_canvas");



  const imagePath = "/img/tempcartype";
  const optCartype: Record<string, CarTypeStyle> = {
    Car: { x: 0, y: 385, imgsrc: imagePath + "/car-front-lpr.png", scale: 1 },
    Motorcycle: { x: 0, y: 310, imgsrc: imagePath + "/motorcycle-lpr.png", scale: 0.8 },
    Pickup: { x: 0, y: 390, imgsrc: imagePath + "/pickup-rear-lpr.png", scale: 0.9 },
    Van: { x: 0, y: 435, imgsrc: imagePath + "/van-front-lpr.png", scale: 0.8 },
    Bus: { x: 0, y: 490, imgsrc: imagePath + "/bus-front-lpr.png", scale: 0.65 },
    Truck: { x: 0, y: 435, imgsrc: imagePath + "/truck-front-lpr.png", scale: 0.7 },
    Tricycle: { x: 0, y: 325, imgsrc: imagePath + "/tuktuk-front-lpr.png", scale: 0.8 },
    Other: {
      x: 165,
      y: 310,
      imgsrc: imagePath + "/sidecar-rear-lpr.png",
      scale: 0.7,
    },
  };
  const defaultCartype: CarTypeStyle = optCartype.Car;

  const yProvinceOffset = province ? 35 : 0;
  const selectedCar = optCartype[carType] || defaultCartype;

  await document.fonts.ready;

  try {
    canvasBlacklist.getObjects().forEach((obj: any) => canvasBlacklist.remove(obj));
    canvasBlacklist.discardActiveObject();
    canvasBlacklist.requestRenderAll();

    const img = await FabricImage.fromURL(selectedCar.imgsrc);
    const maxWidth = 800;
    const scale = img.width > maxWidth ? maxWidth / img.width : 1;

    canvasBlacklist.setDimensions({
      width: img.width * scale,
      height: img.height * scale,
    });

    img.left = canvasBlacklist.width / 2;
    img.top = canvasBlacklist.height / 2;
    img.scaleX = scale;
    img.scaleY = scale;
    canvasBlacklist.add(img);

    const textObj = new IText(plateNumber.trim(), {
      left: canvasBlacklist.width / 2 + selectedCar.x,
      top: selectedCar.y,
      originX: "center",
      fontFamily: "sarabun",
      fontSize: _.toInteger(36 * selectedCar.scale),
      fill: "#000000",
      padding: 10,
      fontWeight: "bold",
    });

    canvasBlacklist.add(textObj);
    canvasBlacklist.setActiveObject(textObj);

    if (province) {
      const provinceObj = new IText(province, {
        left: canvasBlacklist.width / 2 + selectedCar.x,
        top: selectedCar.y + _.toInteger(yProvinceOffset * selectedCar.scale),
        originX: "center",
        fontFamily: "sarabun",
        fontSize: _.toInteger(20 * selectedCar.scale),
        fill: "#000000",
        padding: 10,
      });
      canvasBlacklist.add(provinceObj);
    }

    await document.fonts.ready;
    canvasBlacklist.requestRenderAll();
    canvasBlacklist.discardActiveObject();
    canvasBlacklist.renderAll();

    return canvasBlacklist.toDataURL({ format: "jpeg", multiplier: 1, quality: 1 });
  } catch (error) {
    console.error("Error generating car image:", error);
    throw error;
  }
};
