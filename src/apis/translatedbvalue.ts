const cartypedict:any = {
  Car: "รถยนต์",
  Sedan: "รถยนต์",
  MPV: "รถยนต์",
  SUV: "รถยนต์",
  SaloonCar: "รถยนต์",
  PassengerCar: "รถยนต์",
  sedan: "รถยนต์",
  suv: "รถยนต์",
  mpv: "รถยนต์",
  coupe: "รถยนต์",
  car: "รถยนต์",
  midvehicle: "รถยนต์",
  microvehicle: "รถยนต์",

  Motorcycle: "รถมอเตอร์ไซค์",
  motorcycle: "รถมอเตอร์ไซค์",
  Tricycle: "รถมอเตอร์ไซค์",
  tricycle: "รถมอเตอร์ไซค์",
  motorcyclesidecar: "รถมอเตอร์ไซค์",

  Truck: "รถบรรทุก",
  truck: "รถบรรทุก",
  largevehicle: "รถบรรทุก",
  LargeTruck: "รถบรรทุก",
  MidTruck: "รถบรรทุก",
  "Heavy Truck": "รถบรรทุก",
  "Medium Truck": "รถบรรทุก",

  Bus: "รถบัส",
  bus: "รถบัส",
  MidPassengerCar: "รถบัส",
  Microbus: "รถบัส",
  "Large Bus": "รถบัส",
  "Medium Bus": "รถบัส",

  Pickup: "รถกระบะ",
  pickup: "รถกระบะ",

  Van: "รถตู้",
  van: "รถตู้",

  tuktuk: "รถประเภทอื่นๆ",
  MicroTruck: "รถประเภทอื่นๆ",

  "": "ไม่ทราบประเภทรถ",
  Unknown: "ไม่ทราบประเภทรถ",
  "-": "ไม่ทราบประเภทรถ",
};

const carbranddict:any  = {
  ChangAn1: "ChangAn",
  ChangAn2: "ChangAn",
  Chery2: "Chery",
  Mazda2: "Mazda",
  Kia2: "Kia",
  Jaguar2: "Jaguar",
  Hino2: "Hino",
  Ford2: "Ford",
  Alphard2: "Alphard",
  Volvo2: "Volvo",
  Lsuzu: "Isuzu",
  Toyota2: "Toyota",
  "-": "ไม่ทราบยี่ห้อ",
  Unknown: "ไม่ทราบยี่ห้อ",
  "": "ไม่ทราบยี่ห้อ",
};

const carcolordict:any  = {
  White: "ขาว",
  Black: "ดำ",
  Blue: "น้ำเงิน",
  Brown: "น้ำตาล",
  DarkOrange: "ส้ม",
  Gray: "เทา",
  Grey: "เทา",
  Green: "เขียว",
  Pink: "ชมพู",
  Purple: "ม่วง",
  Red: "แดง",
  Silver: "เงิน",
  Yellow: "เหลือง",
  white: "ขาว",
  black: "ดำ",
  blue: "น้ำเงิน",
  brown: "น้ำตาล",
  orange: "ส้ม",
  gray: "เทา",
  grey: "เทา",
  green: "เขียว",
  pink: "ชมพู",
  purple: "ม่วง",
  red: "แดง",
  silver: "เงิน",
  yellow: "เหลือง",
  gold: "ทอง",
  "": "ไม่ทราบสี",
  Unknown: "ไม่ทราบสี",
};

const platetypedict:any  = {
  White: "ป้ายพื้นสีขาว",
  Yellow: "ป้ายพื้นสีเหลือง",
  Red: "ป้ายพื้นสีแดง",
  Graphic: "ป้ายประมูล",
  Black: "ป้ายพื้นสีดำ",
  Blue: "ป้ายน้ำเงิน",
  Green: "ป้ายพื้นสีเขียว",
  "motorcycle-white-black": "ป้ายพื้นสีขาว",
  "normal-white-black": "ป้ายพื้นสีขาว",
  "normal-yellow-black": "ป้ายพื้นสีเหลือง",
  "motorcycle-yellow-black": "ป้ายพื้นสีเหลือง",
  "normal-graphic-black": "ป้ายประมูล",
  "normal-white-green": "ป้ายพื้นสีเขียว",
  "normal-white-blue": "ป้ายพื้นสีขาว",
  "motorcycle-red-black": "ป้ายพื้นสีแดง",
  "normal-red-black": "ป้ายพื้นสีแดง",
  "normal-orange-black": "ป้ายพื้นสีส้มแสด",
  "army-white-black": "รถราชการ",
  "army-black-white": "รถราชการ",
  malaysia: "ป้ายพื้นสีดำ",
  "-": "ไม่ทราบประเภทป้าย",
  Unknown: "ไม่ทราบประเภทป้าย",
  UNKNOWN: "ไม่ทราบประเภทป้าย",
  "": "ไม่ทราบประเภทป้าย",
};

const unknowntypedictplate:any  = {
  Unknown: "ไม่ทราบป้ายทะเบียนรถ",
  UNKNOWN: "ไม่ทราบป้ายทะเบียนรถ",
  "": "ไม่ทราบป้ายทะเบียนรถ",
  "-": "ไม่ทราบป้ายทะเบียนรถ",
};

const unknowntypedictprov:any  = {
  Unknown: "ไม่ทราบจังหวัด",
  UNKNOWN: "ไม่ทราบจังหวัด",
  "": "ไม่ทราบจังหวัด",
  "-": "ไม่ทราบจังหวัด",
};

const translatecartype = (input:any): string => {
  if (input in cartypedict) return cartypedict[input];
  else return input;
};
const translatecarcolor = (input:any): string => {
  if (input in carcolordict) return carcolordict[input];
  else return input;
};
const translateplatetype = (input:any): string => {
  if (input in platetypedict) return platetypedict[input];
  else return input;
};

const translatecarbrand = (input:any): string => {
  if (input in carbranddict) return carbranddict[input];
  else return input;
};

const translateprovince = (input:any): string => {
  if (input in unknowntypedictprov) return unknowntypedictprov[input];
  else return input;
};
const translateplatenum = (input:any): string => {
  if (input in unknowntypedictplate) return unknowntypedictplate[input];
  else return input;
};

export {
  translatecartype,
  translatecarcolor,
  translateplatetype,
  translatecarbrand,
  translateprovince,
  translateplatenum,
};
