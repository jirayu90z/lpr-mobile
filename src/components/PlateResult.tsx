function convertPlateStyle(platecolor: string): { color: string; text: string } {
  let color = "#fff";
  let text = "#000";
  switch (platecolor) {
    case "ป้ายพื้นสีขาว":
      color = "#fff";
      break;
    case "ป้ายพื้นสีเหลือง":
      color = "#e1d614";
      break;
    case "ป้ายพื้นสีแดง":
      color = "#e11414";
      break;
    case "ป้ายพื้นสีเขียว":
      color = "#4CAF50";
      text = "#fff";
      break;
    case "ป้ายพื้นสีส้มแสด":
      color = "#FFA500";
      break;
    case "ป้ายพื้นสีน้ำเงิน":
      color = "#2196F3";
      break;
    case "รถราชการ":
    case "ป้ายพื้นสีดำ":
      color = "#222222";
      text = "#fff";
      break;
    case "ป้ายประมูล":
      color = "#e6a0f8";
      break;
    default:
      break;
  }

  return { color, text };
}

function PlateResult({ plate, province, color }: { plate: string; province: string; color: string }): any {
  const style = convertPlateStyle(color);
  return (
    <div className="plate-ui" style={{ textAlign: "center", background: style.color, color: style.text, border: "2px solid #101010", padding: "5px", borderRadius: ".5em" }}>
      <div className="text-6xl">{plate}</div>
      <div className="text-2xl">{province}</div>
    </div>
  );
}

export default PlateResult;
