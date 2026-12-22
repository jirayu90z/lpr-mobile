import React from "react";

function AnouncementBar({count}: any) :any{
  return (
    <div style={{ padding: "5px", color: "white", position: "relative" }} className="anouncement-bar">
      <img src="./img/note.png" style={{ position: "absolute", width: "1.5em", top: "3px" }} />{" "}
      <span style={{ paddingLeft: "2.1em", fontSize: "0.75em" }}>จำนวนการแจ้งเตือนรถต้องสงสัยประจำวันนี้ {(count || 0).toLocaleString("th")} คัน</span>
    </div>
  );
}

export default AnouncementBar;
