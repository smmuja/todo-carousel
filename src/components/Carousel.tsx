import { useState } from "react";

interface Img {
  id: number;
  src: string;
}

const images: Img[] = [
  {
    id: 1,
    src: "https://cdn.pixabay.com/photo/2015/11/16/14/43/cat-1045782_640.jpg",
  },
  {
    id: 2,
    src: "https://images.pexels.com/photos/20787/pexels-photo.jpg",
  },
  {
    id: 3,
    src: "https://upload.wikimedia.org/wikipedia/commons/7/74/A-Cat.jpg",
  },
];

export function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  function handlePrev() {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : Math.max(prev - 1, 0)
    );
  }

  function handleNext() {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : Math.min(prev + 1, images.length - 1)
    );
  }

  return (
    <>
      {/* {images.map((img) => (
        <div
          className="flex justify-center
        "
        >
          <img key={img.id} src={img.src} className="w-sm" />
        </div>
      ))} */}
      <img
        src={images[currentIndex].src}
        alt=""
        className="max-w-[70vw] lg:max-w-[30vw] w-full h-auto mx-auto"
      />
      <p>Current index : {currentIndex}</p>

      <div className="flex gap-3 justify-center">
        {images.map((_, index) => (
          <button
            key={index}
            className={`${
              currentIndex === index ? "bg-blue-700" : ""
            } border h-2 w-2 rounded-full`}
          ></button>
        ))}
      </div>
      <div className="flex gap-3 justify-center my-3 ">
        <button
          onClick={handlePrev}
          className="p-3 border hover:cursor-pointer"
        >
          {" "}
          {`<`}
        </button>
        <button
          onClick={handleNext}
          className="p-3 border hover:cursor-pointer"
        >
          {" "}
          {`>`}
        </button>
      </div>
    </>
  );
}
