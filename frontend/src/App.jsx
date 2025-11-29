import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", description: "" });

  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then(res => setProducts(res.data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/products", form)
      .then(res => setProducts([...products, res.data]));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Gestion des Produits (MERN)</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name"
               onChange={e => setForm({ ...form, name: e.target.value })} />

        <input placeholder="Price"
               onChange={e => setForm({ ...form, price: e.target.value })} />

        <input placeholder="Description"
               onChange={e => setForm({ ...form, description: e.target.value })} />

        <button type="submit">Ajouter</button>
      </form>

      <h2>Liste des produits</h2>
      <ul>
        {products.map(p => (
          <li key={p._id}>{p.name} — {p.price} DT</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
