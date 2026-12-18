// 🔧 Extra (no está en la lección): el menú de la tienda original
// (Inicio, Contacto, Finalizar compra) navega con el estado "pagina" de App.
function Header({ totalUnidades, pagina, onNavegar }) {
  const ir = (destino) => (e) => {
    e.preventDefault();
    onNavegar(destino);
  };

  return (
    <header>
      <div className="barra">
        <a href="/" className="logo" onClick={ir("inicio")}>Tienda Virtual</a>
        <nav className="menu">
          <a href="/" onClick={ir("inicio")} aria-current={pagina === "inicio" ? "page" : undefined}>Inicio</a>
          <a href="/contacto" onClick={ir("contacto")} aria-current={pagina === "contacto" ? "page" : undefined}>Contacto</a>
          <a href="/checkout" onClick={ir("checkout")} aria-current={pagina === "checkout" ? "page" : undefined}>Finalizar compra</a>
          <a href="#carrito" onClick={() => pagina !== "inicio" && onNavegar("inicio")}>
            🛒 Carrito ({totalUnidades})
          </a>
        </nav>
      </div>
    </header>
  );
}
export default Header;
