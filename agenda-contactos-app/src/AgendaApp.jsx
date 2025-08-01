import { useEffect, useState } from "react";
import FormularioContacto from "./components/FormularioContacto";
import ListaContactos from "./components/ListaContactos";
import BuscadorContactos from "./components/BuscadorContactos";

const AgendaApp = () => {
  const [contactos, setContactos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const datosGuardados = JSON.parse(localStorage.getItem("contactos")) || [];
    setContactos(datosGuardados);
  }, []);

  useEffect(() => {
    localStorage.setItem("contactos", JSON.stringify(contactos));
  }, [contactos]);

  const agregarContacto = (nuevo) => {
    const existe = contactos.some(c => c.email === nuevo.email);
    if (!existe) {
      setContactos([...contactos, nuevo]);
    } else {
      alert("Ya existe un contacto con ese correo.");
    }
  };

  const eliminarContacto = (email) => {
    const nuevos = contactos.filter(c => c.email !== email);
    setContactos(nuevos);
  };

  const contactosFiltrados = contactos.filter(c =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h1>Agenda de Contactos</h1>
      <FormularioContacto agregarContacto={agregarContacto} />
      <BuscadorContactos busqueda={busqueda} setBusqueda={setBusqueda} />
      <ListaContactos contactos={contactosFiltrados} eliminarContacto={eliminarContacto} />
    </div>
  );
};

export default AgendaApp;
