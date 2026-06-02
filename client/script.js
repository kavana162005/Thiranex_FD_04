let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".product-card button");

buttons.forEach((button, index) => {

  button.addEventListener("click", () => {

    const productCards = document.querySelectorAll(".product-card");

    const card = productCards[index];

    const product = {
      name: card.querySelector("h3").innerText,
      price: card.querySelector(".price").innerText,
      image: card.querySelector("img").src
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    showNotification(product.name + " Added To Cart");

  });

});


function showNotification(message){

  const notification = document.createElement("div");

  notification.classList.add("notification");

  notification.innerText = message;

  document.body.appendChild(notification);

  setTimeout(() => {

    notification.remove();

  }, 3000);

}