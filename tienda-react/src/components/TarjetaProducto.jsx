function TarjetaProducto({ producto, onAgregar }) {
  return (
    <article className={producto.stock === 0 ? "producto agotado" : "producto"}>
      {producto.oferta && <span className="etiqueta-oferta">Oferta</span>}
      <img src={producto.imagen} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p className="precio">${producto.precio.toLocaleString("es-AR", { minimumFractionDigits: 2 })}</p>
      <p>{producto.stock > 0 ? `Stock: ${producto.stock}` : "Sin stock"}</p>
      <button
        className="boton"
        disabled={producto.stock === 0}
        onClick={() => onAgregar(producto)}
      >
        {producto.stock === 0 ? "Sin stock" : "Agregar al carrito"}
      </button>
    </article>
  );
}

export default TarjetaProducto;
