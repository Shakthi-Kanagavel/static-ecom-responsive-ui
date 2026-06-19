fetch("http://localhost:3000/api/v1/products")
  .then(res => res.json())
  .then(data => {
    console.log(data); // Show products on UI
  });

const placeOrder = async () => {
  await fetch("http://localhost:3000/api/v1/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify([
      {
        product: { _id: "PRODUCT_ID", price: 100 },
        qty: 2
      }
    ])
  });
};