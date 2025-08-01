const Contacto = ({ contacto, eliminarContacto }) => {
  const { nombre, email, telefono } = contacto;

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <strong>{nombre}</strong><br />
        <span>{email}</span><br />
        <span>{telefono}</span>
      </div>
      <button
        onClick={() => eliminarContacto(email)}
        className="btn btn-danger btn-sm"
      >
        Eliminar
      </button>
    </li>
  );
};

export default Contacto;

