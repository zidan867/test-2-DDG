function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const errorElement = document.getElementById("error");

  // Validasi sederhana: pastikan email dan password terisi
  if (email && password) {
    // Simpan nama user ke session storage agar bisa dibaca oleh session.js
    sessionStorage.setItem("namauser", email);

    // Arahkan ke halaman produk setelah login berhasil
    window.location.href = "product.html";
  } else {
    // Tampilkan pesan error jika ada field yang kosong
    errorElement.classList.remove("hidden");
    errorElement.innerText = "Email dan password harus diisi!";
  }
}
