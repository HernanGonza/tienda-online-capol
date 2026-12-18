import { useState } from "react";

// 🔧 Extra (no está en la lección): checkout.html migrado a React
function Checkout({ items, onConfirmar }) {
  const [compraHecha, setCompraHecha] = useState(false);
  const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  const confirmar = (e) => {
    e.preventDefault();
    onConfirmar();          // la compra se hizo: App vacía el carrito
    setCompraHecha(true);
    e.target.reset();
  };

  return (
    <main className="formulario">
      <h1>Finalizar compra</h1>
      <section className="carrito">
        <h2>Resumen de tu compra</h2>
        <ul>
          {compraHecha ? (
            <li>¡Gracias por tu compra!</li>
          ) : items.length === 0 ? (
            <li>Tu carrito está vacío</li>
          ) : (
            items.map((i) => (
              <li key={i.id}>
                {i.nombre} x {i.cantidad} - ${(i.precio * i.cantidad).toLocaleString("es-AR")}
              </li>
            ))
          )}
        </ul>
        <p>Total: <strong>${total.toLocaleString("es-AR")}</strong></p>
      </section>

      <form onSubmit={confirmar}>
        <fieldset>
          <legend>Datos personales</legend>
          <label htmlFor="nombre">Nombre y apellido</label>
          <input type="text" id="nombre" name="nombre" required />
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
          <label htmlFor="telefono">Teléfono</label>
          <input type="tel" id="telefono" name="telefono" />
        </fieldset>
        <fieldset>
          <legend>Envío</legend>
          <label htmlFor="direccion">Dirección</label>
          <input type="text" id="direccion" name="direccion" required />
          <label htmlFor="provincia">Provincia</label>
          <select id="provincia" name="provincia" required defaultValue="">
            <option value="">Elegí una provincia</option>
            <option value="buenos-aires">Buenos Aires</option>
            <option value="catamarca">Catamarca</option>
            <option value="cordoba">Córdoba</option>
            <option value="corrientes">Corrientes</option>
            <option value="misiones">Misiones</option>
          </select>
        </fieldset>
        <fieldset>
          <legend>Pago</legend>
          <input type="radio" id="tarjeta" name="pago" value="tarjeta" required />
          <label htmlFor="tarjeta">Tarjeta</label>
          <input type="radio" id="transferencia" name="pago" value="transferencia" />
          <label htmlFor="transferencia">Transferencia</label>
        </fieldset>
        <input type="checkbox" id="terminos" name="terminos" required />
        <label htmlFor="terminos">Acepto los términos y condiciones</label>
        <button type="submit">Confirmar compra</button>
      </form>
    </main>
  );
}
export default Checkout;
