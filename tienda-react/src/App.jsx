import { useState, useEffect } from "react";
import Header from "./components/Header";
import Filtros from "./components/Filtros";
import ListaProductos from "./components/ListaProductos";
import DetalleProducto from "./components/DetalleProducto";
import Carrito from "./components/Carrito";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Contacto from "./components/Contacto";
import Checkout from "./components/Checkout";

const adaptar = (p) => ({
  id: p.id, nombre: p.title, precio: p.price,
  stock: p.stock, categoria: p.category, imagen: p.thumbnail,
  descripcion: p.description,
  oferta: p.discountPercentage >= 10, // Clase 17 (tarea): etiqueta «Oferta»
});

function App() {
  // Datos remotos
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0); // Clase 19 (tarea): sube al tocar «Reintentar»

  // Interfaz
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [seleccionado, setSeleccionado] = useState(null);
  // 🔧 Extra: página visible ("inicio", "contacto" o "checkout"), sin librería de rutas
  const [pagina, setPagina] = useState("inicio");

  // Carrito (con persistencia)
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
    const cargar = async () => {
      try {
        const r = await fetch("https://dummyjson.com/products?limit=20");
        if (!r.ok) throw new Error("Error " + r.status);
        const datos = await r.json();
        setProductos(datos.products.map(adaptar));
      } catch (e) {
        setError(e.message);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, [intento]);

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  // Acciones del carrito
  const agregar = (producto) => {
    const existe = carrito.find((i) => i.id === producto.id);
    if (existe) {
      setCarrito(carrito.map((i) =>
        i.id === producto.id && i.cantidad < producto.stock
          ? { ...i, cantidad: i.cantidad + 1 } : i));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const cambiarCantidad = (id, cambio) => {
    setCarrito(
      carrito
        .map((i) => (i.id === id ? { ...i, cantidad: i.cantidad + cambio } : i))
        .filter((i) => i.cantidad > 0)
    );
  };

  const quitar = (id) => setCarrito(carrito.filter((i) => i.id !== id));
  const vaciar = () => setCarrito([]);

  // Clase 19 (tarea): volver a pedir los productos
  const reintentar = () => {
    setError(null);
    setCargando(true);
    setIntento(intento + 1);
  };

  const navegar = (destino) => {
    setPagina(destino);
    window.scrollTo(0, 0);
  };

  // Datos derivados (se calculan, no se guardan en estado)
  const categorias = [...new Set(productos.map((p) => p.categoria))];
  const totalUnidades = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
    (categoria === "todas" || p.categoria === categoria)
  );

  return (
    <>
      <Header totalUnidades={totalUnidades} pagina={pagina} onNavegar={navegar} />

      {pagina === "inicio" && (
        <>
          <Hero />
          <main>
            <h2>Nuestros productos</h2>
            <Filtros
              busqueda={busqueda} onBusqueda={setBusqueda}
              categoria={categoria} onCategoria={setCategoria}
              categorias={categorias}
            />

            {cargando && (
              <p className="cargando">
                <span className="spinner" aria-hidden="true"></span>
                Cargando productos...
              </p>
            )}
            {error && (
              <div className="error">
                <p>No se pudo cargar: {error}</p>
                <button className="boton" onClick={reintentar}>Reintentar</button>
              </div>
            )}
            {!cargando && !error && (
              <ListaProductos
                productos={filtrados}
                onAgregar={agregar}
                onVerDetalle={setSeleccionado}
              />
            )}

            <Carrito
              items={carrito} onCambiar={cambiarCantidad} onQuitar={quitar}
              onVaciar={vaciar} onFinalizar={() => navegar("checkout")}
            />
          </main>

          {seleccionado && (
            <DetalleProducto
              producto={seleccionado}
              onCerrar={() => setSeleccionado(null)}
              onAgregar={agregar}
            />
          )}
        </>
      )}

      {pagina === "contacto" && <Contacto />}
      {pagina === "checkout" && <Checkout items={carrito} onConfirmar={vaciar} />}

      <Footer />
    </>
  );
}

export default App;
