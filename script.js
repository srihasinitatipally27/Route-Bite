function placeOrder(){
  fetch("http://localhost:5000/order",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ items: cart, total: 200 })
  })
  .then(res=>res.json())
  .then(data=>{
    alert("Order placed! ID: "+data.id);
  });
}
async function trackOrder(id){
  const res = await fetch("http://localhost:5000/track/"+id);
  const data = await res.json();
  console.log(data);
}