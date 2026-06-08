// Get current user name from session storage
const currentUserName = sessionStorage.getItem("namauser");
if (currentUserName) {
  document.getElementById("namauser").innerText =
    "selamat datang, " + currentUserName;
}

// Function to logout user
function logoutUser() {
  sessionStorage.clear();
  window.location.href = "login.html";
}

//fakestoreapi.com/products/1
