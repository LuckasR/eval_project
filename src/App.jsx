import React, { useEffect, useState } from "react";
import { fetchProducts, fetchProductDetail, deleteProduct as apiDeleteProduct } from "./utils/product_api";
import { parseProductsXML, parseProductDetailXML } from "./utils/xmlParser";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      // Récupérer la liste des produits (XML)
      const xml = await fetchProducts();
      const productList = parseProductsXML(xml);
      // Récupérer les détails de chaque produit  
      const detailedProducts = await Promise.all(
        productList.map(async (p) => {
          const detailXML = await fetchProductDetail(p["@_id"]);
          return parseProductDetailXML(detailXML);
        })
      );
      setProducts(detailedProducts);
    }
    loadProducts();
  }, []);

  async function handleDelete(id) {
    const ok = await apiDeleteProduct(id);
    if (ok) {
      alert("Produit supprimé");
      setProducts(products.filter((p) => p.id !== id));
    } else {
      alert("Erreur suppression");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Liste des Produits</h1>
      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prix</th>
            <th>Reference</th>
            <th>Quantite</th>
            <th>Actif</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name.language[0]["#text"]}</td>
              <td>{p.price}</td>
              <td>{p.reference}</td>
              <td>{p.quantity["#text"]}</td>
              <td>{p.active == 1 ? "Oui" : "Non"}</td>
              <td>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;