import Contacto from "./Contacto";

const ListaContactos = ({ contactos, eliminarContacto }) => {
  if (contactos.length === 0) return <p className="text-muted">No hay contactos.</p>;

  return (
    <ul className="list-group">
      {contactos.map((c) => (
        <Contacto key={c.email} contacto={c} eliminarContacto={eliminarContacto} />
      ))}
    </ul>
  );
};

export default ListaContactos;

