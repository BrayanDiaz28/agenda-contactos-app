import { useState, useEffect } from 'react';
import FormularioContacto from './assets/FormularioContacto';
import ListaContactos from './ListaContactos';

function App() {
  const [contactos, setContactos] = useState([]);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    const almacenados = JSON.parse(localStorage.getItem('contactos')) || [];
    setContactos(almacenados);
  }, []);

  useEffect(() => {
    localStorage.setItem('contactos', JSON.stringify(contactos));
  }, [contactos]);

  const agregarContacto = (nuevo) => {
    setContactos([...contactos, nuevo]);
  };

  const eliminarContacto = (telefono) => {
    setContactos(contactos.filter(c => c.telefono !== telefono));
  };

  const contactosFiltrados = contactos.filter(c =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Agenda de Contactos</h1>
      <FormularioContacto onAgregar={agregarContacto} />
      <input
        type="text"
        placeholder="Buscar contacto"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <ListaContactos contactos={contactosFiltrados} onEliminar={eliminarContacto} />
    </div>
  );
}

export default App;

