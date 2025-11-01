import React, { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../src/firebaseConfig";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";

const AuthForm = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let userCredential;
      if (isRegister) {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        Swal.fire({
          icon: "success",
          title: "Cuenta creada con éxito",
          text: "¡Bienvenido al conteo de matches de SF6!",
          confirmButtonColor: "#4f4ba1",
        });
      } else {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
        Swal.fire({
          icon: "success",
          title: "Ingreso exitoso",
          text: "¡Listo para seguir sumando matches!",
          confirmButtonColor: "#4f4ba1",
        });
      }

      onLogin(userCredential.user);
    } catch (error) {
      console.error(error);

      // ⚠️ Mostrar alert personalizado
      if (error.code === "auth/invalid-credential" || error.code === "auth/user-not-found") {
        Swal.fire({
          icon: "error",
          title: "Usuario no registrado",
          text: "Por favor registrate antes de iniciar sesión.",
          confirmButtonColor: "#4f4ba1",
        });
      } else if (error.code === "auth/weak-password") {
        Swal.fire({
          icon: "warning",
          title: "Contraseña débil",
          text: "La contraseña debe tener al menos 6 caracteres.",
          confirmButtonColor: "#4f4ba1",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Ocurrió un error. Intenta nuevamente.",
          confirmButtonColor: "#4f4ba1",
        });
      }
    }
  };

  return (
    <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px", borderRadius: "1rem" }}>
      {/* 🟣 Mensaje de bienvenida */}
      <h3 className="text-center mb-3" style={{ color: "#4f4ba1" }}>
        Bienvenido al conteo de matches de SF6
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ejemplo@tucorreo.com"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
          />
        </div>

        <button type="submit" className="btn w-100 mt-2" style={{ background: "#4f4ba1", color: "white" }}>
          {isRegister ? "Registrarse" : "Iniciar sesión"}
        </button>
      </form>

      <div className="text-center mt-3">
        <small>
          {isRegister ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
          <button
            className="btn btn-link p-0"
            onClick={() => setIsRegister(!isRegister)}
            style={{ color: "#4f4ba1", textDecoration: "none" }}
          >
            {isRegister ? "Inicia sesión" : "Regístrate"}
          </button>
        </small>
      </div>
    </div>
  );
};

export default AuthForm;
