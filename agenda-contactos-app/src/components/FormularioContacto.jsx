import { useState } from "react";

const FormularioContacto = ({ agregarContacto }) => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !email || !telefono) return;

    agregarContacto({ nombre, email, telefono });
    setNombre("");
    setEmail("");
    setTelefono("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input
          className="form-control"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre completo"
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Correo</label>
        <input
          className="form-control"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Correo electrónico"
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Teléfono</label>
        <input
          className="form-control"
          type="text"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          placeholder="Número de teléfono"
        />
      </div>
      <button className="btn btn-primary">Agregar</button>
    </form>
  );
};

export default FormularioContacto;

