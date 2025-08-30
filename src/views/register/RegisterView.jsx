import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";

export const RegisterView = () => {
  const schema = yup.object({
    usuario: yup.string(),
    email: yup.string().matches(/[@.]/, "No valid mail"),
    password: yup.string()
    .min(8)
    .matches(/[A-Za-z]/)
    .matches(/[0-9]/)
    .matches(/[!@#$%^&*()]/)
  });

  const { register, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 personal-background-2" style={{width:'100vw'}}>
      <section className="w-100" style={{ maxWidth: "500px" }}>
        <form onSubmit={handleSubmit(onSubmit)} className="bg-dark p-4 rounded shadow text-light">
          <h1 className="text-center fw-bold mb-4">Registro</h1>

          <div className="mb-3">
            <label htmlFor="usuario" className="form-label">Usuario</label>
            <input
              type="text"
              id="usuario"
              className="form-control"
              {...register("usuario")}
              placeholder="Ingresa tu nombre de usuario"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Correo</label>
            <input
              type="email"
              id="email"
              className="form-control"
              {...register("email")}
              placeholder="ejemplo@correo.com"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input
              type="password"
              id="password"
              className="form-control"
              {...register("password")}
              placeholder="********"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="confirm_password" className="form-label">Confirmar contraseña</label>
            <input
              type="password"
              id="confirm_password"
              className="form-control"
              {...register("confirm_password")}
              placeholder="********"
              required
            />
          </div>

          <button type="submit" className="btn btn-success w-100 mt-3">
            Enviar
          </button>
        </form>
      </section>
    </div>
  );
};
