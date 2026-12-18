function TarjetaProducto({ producto, onAgregar, onVerDetalle }) {
  return (
    <article className={producto.stock === 0 ? "producto agotado" : "producto"}>
      {producto.oferta && <span className="etiqueta-oferta">Oferta</span>}
      <img src={producto.imagen} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p className="precio">${producto.precio.toLocaleString("es-AR")}</p>
      <button
        className="boton"
        disabled={producto.stock === 0}
        onClick={() => onAgregar(producto)}
      >
        {producto.stock === 0 ? "Sin stock" : "Agregar al carrito"}
      </button>
      <button className="boton-secundario" onClick={() => onVerDetalle(producto)}>
        Ver detalle
      </button>
    </article>
  );
}
export default TarjetaProducto;
