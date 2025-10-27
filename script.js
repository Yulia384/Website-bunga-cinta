/* 🌸 Script untuk Website Bunga Cinta Aska Pradana 🌸 */

/* ======= Efek Sambutan Saat Halaman Dibuka ======= */
document.addEventListener("DOMContentLoaded", () => {
  const welcomeText = document.createElement("div");
  welcomeText.innerText = "✨ Welcome to Bunga Cinta Aska Pradana’s Website ✨";
  welcomeText.style.position = "fixed";
  welcomeText.style.top = "20px";
  welcomeText.style.left = "50%";
  welcomeText.style.transform = "translateX(-50%)";
  welcomeText.style.backgroundColor = "#ff80aa";
  welcomeText.style.color = "white";
  welcomeText.style.padding = "10px 20px";
  welcomeText.style.borderRadius = "20px";
  welcomeText.style.boxShadow = "0 3px 10px rgba(255, 128, 170, 0.4)";
  welcomeText.style.fontFamily = "Poppins, sans-serif";
  welcomeText.style.zIndex = "999";
  welcomeText.style.opacity = "0";
  welcomeText.style.transition = "opacity 1s ease-in-out";

  document.body.appendChild(welcomeText);

  setTimeout(() => {
    welcomeText.style.opacity = "1";
  }, 500);

  setTimeout(() => {
    welcomeText.style.opacity = "0";
    setTimeout(() => welcomeText.remove(), 1000);
  }, 4000);
});

/* ======= Tombol "Kembali ke Atas" ======= */
const backToTop = document.createElement("button");
backToTop.innerText = "⬆ Back to Top";
backToTop.style.position = "fixed";
backToTop.style.bottom = "20px";
backToTop.style.right = "20px";
backToTop.style.backgroundColor = "#ff80aa";
backToTop.style.color = "white";
backToTop.style.border = "none";
backToTop.style.borderRadius = "25px";
backToTop.style.padding = "10px 20px";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
backToTop.style.fontWeight = "bold";
backToTop.style.boxShadow = "0 4px 10px rgba(255, 128, 170, 0.4)";
backToTop.style.transition = "background-color 0.3s ease";
document.body.appendChild(backToTop);

/* Muncul saat scroll ke bawah */
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

/* Aksi tombol kembali ke atas */
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ======= Efek Animasi Saat Hover Gambar Gallery ======= */
const galleryImages = document.querySelectorAll(".gallery-item img");
galleryImages.forEach((img) => {
  img.addEventListener("mouseover", () => {
    img.style.transform = "scale(1.05)";
    img.style.transition = "transform 0.3s ease-in-out";
  });
  img.addEventListener("mouseout", () => {
    img.style.transform = "scale(1)";
  });
});
