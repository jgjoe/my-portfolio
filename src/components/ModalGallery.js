import { useEffect, useRef } from "react";
import { publicAsset } from "../publicAsset";

export default function ModalGallery({ images, startIndex = 0 }) {
  const startRef = useRef(null);

  useEffect(() => {
    startRef.current?.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
  }, []);

  return (
    <div className="modal-gallery">
      {images.map((item, index) => (
        <img
          key={item.src}
          ref={index === startIndex ? startRef : undefined}
          src={publicAsset(item.src)}
          alt={item.alt}
        />
      ))}
    </div>
  );
}
