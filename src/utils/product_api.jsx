import getApiAuth from "./api";

// Gestion des API produits
const API_URL = "/api/products";

export async function fetchProducts() {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: 'Basic ' + getApiAuth(),
    },
  });

  return response.text();
}

export async function fetchProductDetail(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: {
      Authorization: 'Basic ' + getApiAuth(),
    },
  });
    
  return response.text();
}

export async function deleteProduct(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: 'Basic ' + getApiAuth(),
    },
  });

  return response.ok;
}