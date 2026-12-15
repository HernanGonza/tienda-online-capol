import { useState } from "react";

function Contador() {
  const [cantidad, setCantidad] = useState(0);



  return (
    <div>
      <p>Cantidad: {cantidad}</p>
      <button onClick={() => setCantidad(cantidad + 1)}>Sumar</button>
    </div>
  );
}

export default Contador;



