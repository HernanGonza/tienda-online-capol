function Header({ unidades }) {
  return (
    <header>
      <div className="barra">
        <p className="logo">Tienda Virtual</p>
        <nav>
          <ul className="menu">
            <li><a href="#">Inicio</a></li>
            <li><a href="#">Contacto</a></li>
            <li>🛒 Carrito ({unidades})</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
