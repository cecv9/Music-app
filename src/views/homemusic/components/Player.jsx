import { useState } from "react";



export const Player = () => {
  const [isPlaying, setIsPlaying] = useState(false);

    const handlePlay = () => {
    setIsPlaying(true);
    // Aquí podrías agregar lógica para reproducir audio
    console.log("Reproduciendo...");
  };

  return (
    <>
      <div
        className="container-fluid d-flex justify-content-around text-light personal-background shadow"
        style={{ height: "15dvh", width: "100vw" }}
      >
        <section className="icons1 w-25 h-100"></section>
        <section className="icons2 h-100 w-50 d-flex justify-content-center align-items-center flex-column bg-light-dark">
          <section className="">
            <i className="bi bi-rewind fs-2 m-2"></i>
            <i
              className={`bi ${isPlaying ? "bi-pause" : "bi-play"} m-2`}
              style={{ fontSize: "2.5rem", cursor: "pointer" }}
              onClick={handlePlay}
            ></i>
            <i className="bi bi-fast-forward fs-2 m-2"></i>
          </section>
          <progress id="file" max="100" value="10" style={{ width: "80%" }}>
            10%
          </progress>
        </section>
        <section className="icons3 h-100 w-25 pt-5 ps-3">
          <i className="bi bi-shuffle fs-4 m-4  me-1 btn-link"></i>
        </section>
      </div>
    </>
  );
};
