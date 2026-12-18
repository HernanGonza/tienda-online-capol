import { useState } from "react";

// 🔧 Extra (no está en la lección): contacto.html migrado a React
const vacio = { nombre: "", email: "", motivo: "consulta", mensaje: "" };

function Contacto() {
  const [datos, setDatos] = useState(vacio);
  const [respuesta, setRespuesta] = useState("");

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault(); // evita la recarga
    setRespuesta("Gracias " + datos.nombre + " te esperamos pronto");
    setDatos(vacio); // vacía los campos
  };

  return (
    <main className="formulario">
      <h1>Contacto</h1>
      <p>¿Tenés una consulta? Escribinos y te respondemos en 24 horas.</p>
      <form className="formulario" onSubmit={enviar}>
        <label htmlFor="nombre">Nombre completo</label>
        <input
          type="text" id="nombre" name="nombre" required minLength={3}
          value={datos.nombre} onChange={cambiar}
        />
        <label htmlFor="email">Email</label>
        <input
          type="email" id="email" name="email" required
          value={datos.email} onChange={cambiar}
        />
        <label htmlFor="motivo">Motivo</label>
        <select id="motivo" name="motivo" value={datos.motivo} onChange={cambiar}>
          <option value="consulta">Consulta sobre un producto</option>
          <option value="reclamo">Reclamo</option>
          <option value="otro">Otro</option>
        </select>
        <label htmlFor="mensaje">Mensaje</label>
        <textarea
          id="mensaje" name="mensaje" rows={5} required
          value={datos.mensaje} onChange={cambiar}
        />
        <button className="boton" type="submit">Enviar consulta</button>
      </form>
      <p>{respuesta}</p>
    </main>
  );
}
export default Contacto;
