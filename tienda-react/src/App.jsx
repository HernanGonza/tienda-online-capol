import { useState, useEffect } from "react";
import TarjetaProducto from "./components/TarjetaProducto";
import Carrito from "./components/Carrito";
import Header from "./components/Header";
import Footer from "./components/Footer";

const adaptar = (p) => ({
  id: p.id,
  nombre: p.title,
  precio: p.price,
  stock: p.stock,
  categoria: p.category,
  imagen: p.thumbnail,
  oferta: p.discountPercentage >= 10, // Clase 17 (tarea): etiqueta «Oferta»
});

function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
    const cargar = async () => {
      try {
        const respuesta = await fetch("https://dummyjson.com/products?limit=12");
        if (!respuesta.ok) throw new Error("Error " + respuesta.status);
        const datos = await respuesta.json();
        setProductos(datos.products.map(adaptar));
      } catch (e) {
        setError(e.message);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find((item) => item.id === producto.id);
    if (existe) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id && item.cantidad < producto.stock
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  // Clase 18 (tarea): sumar y restar cantidad, vaciar y total de unidades
  const sumar = (id) => {
    setCarrito(
      carrito.map((item) =>
        item.id === id && item.cantidad < item.stock
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  };

  const restar = (id) => {
    setCarrito(
      carrito
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item))
        .filter((item) => item.cantidad > 0)
    );
  };

  const vaciarCarrito = () => setCarrito([]);

  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  // Clase 18 (tarea): categorías a partir de los productos cargados
  const categorias = [...new Set(productos.map((p) => p.categoria))];

  const filtrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
      (categoria === "todas" || p.categoria === categoria)
  );

  // Los return van DESPUÉS de todos los hooks
  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>Ocurrió un error: {error}</p>;

  return (
    <>
      <Header unidades={totalUnidades} />

      <main>
        <input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar productos..."
        />

        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="todas">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <section className="productos">
          {filtrados.map((p) => (
            <TarjetaProducto key={p.id} producto={p} onAgregar={agregarAlCarrito} />
          ))}
        </section>

        <Carrito
          items={carrito}
          onQuitar={quitarDelCarrito}
          onSumar={sumar}
          onRestar={restar}
          onVaciar={vaciarCarrito}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;
