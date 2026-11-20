import React from "react";
import ReactPlayer from "react-player";
import "../css/ReactPlayer.css";
function ViewVideo({ url }: any) {

  url = url || '';
  return (
    <div>
      <div className="player-wrapper" style={{ background: "black" }}>
        <ReactPlayer className="react-player" src={url} width="100%" height="100%" playing controls playsInline />
      </div>
    </div>
  );
}

export default ViewVideo;
