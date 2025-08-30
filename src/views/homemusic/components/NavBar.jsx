import { Link } from "react-router";

export const NavBar = () => {
  return (
    <div
      className=" d-flex align-items-center justify-content-between px-4 py-2 shadow rounded personal-background"
      style={{ width: "100vw", height: "5em" }}
    >
      
      <Link
        to="/"
        className=" sm-no-visible text-light text-decoration-none d-flex align-items-center gap-2"
      >
        <i className="bi bi-house fs-4"></i>
        <span className="fs-5">Inicio</span>
      </Link>
      <div
        className="d-flex align-items-center bg-dark rounded px-2"
        style={{ width: "50%" }}
      >
        <i className="bi bi-search text-light me-2"></i>
        <input
          className="form-control bg-dark text-light border-0"
          type="text"
          placeholder="Buscar música..."
        />
      </div>

      <Link
        to="/register"
        className="text-light text-decoration-none d-flex align-items-center gap-2 hover-shadow"
      >
        <i className="bi bi-person-plus fs-3 ms-2"></i>
        <span className="sm-no-visible fs-5">Registrarse</span>
      </Link>
    </div>
  );
};
