import React from "react";
import "./albumImage.css";

function AlbumImage({ url }) {
  return (
    <div className="albumImage flex">
      <img src={url} alt="Album Art" className="albumImage-art" />
      <div className="albumImage-shadow">
        <img src={url} alt="Shadow" className="albumImage-shadow" />
      </div>
    </div>
  );
}

export default AlbumImage;
