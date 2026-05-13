// Loader script.js
window.onload = function () {
    setTimeout(() => {
      document.getElementById("loader").style.display = "none";
      document.getElementById("loginBox").style.display = "flex";
    }, 2000);
  };
  
  // Login Function
  function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;
  
    if (user && pass) {
      window.location.href = "home.html";
    } else {
      alert("Enter details");
    }
  }

  function login() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(username === "" || email === "" || password === ""){
      alert("Please fill all fields!");
    } else {
      alert("Login Successful!");
    }
  }
  function login() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(username === "" || email === "" || password === ""){
      alert("Please fill all fields!");
    } else {
      // Redirect to app page
      window.location.href = "home.html"; // yahan apni app ka page naam likho
    }
  }


  function showCard(e) {
    e.preventDefault();

    let cardNo = document.getElementById("cardNo").value;
    let price = document.getElementById("price").value;
    let desc = document.getElementById("desc").value;

    let username = localStorage.getItem("username");

    let cardHTML = `
    <div class="card">
    <h3>User: ${username}</h3>
    <p><strong>Card No:</strong> ${cardNo}</p>
    <p><strong>Price:</strong> ${price}</p>
    <p><strong>Description:</strong> ${desc}</p>
  </div>
`;

    document.getElementById("cardBox").innerHTML = cardHTML;
  }
  function goToCart(title, img) {
    // Save data
    localStorage.setItem("productTitle", title);
    localStorage.setItem("productImg", img);

    // Redirect
    window.location.href = "addtocart.html";
  }


  function showCard(event) {

    event.preventDefault();

    // Input values lena
    let cardNo = document.getElementById("cardNo").value;
    let price = document.getElementById("price").value;
    let desc = document.getElementById("desc").value;

    // Card box
    let cardBox = document.getElementById("cardBox");

    // New card create
    let card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>User Card</h3>
      <p><strong>Card No:</strong> ${cardNo}</p>
      <p><strong>Price:</strong> ${price}</p>
      <p><strong>Description:</strong> ${desc}</p>
    `;

    // Card add karna
    cardBox.appendChild(card);

    // Form reset
    document.querySelector("form").reset();
  }