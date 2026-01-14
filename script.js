const helloBtn = document.getElementById("helloBtn");

if (helloBtn) {
  helloBtn.addEventListener("click", () => {
    alert("สวัสดีครับ ยินดีต้อนรับสู่ Portfolio ของฉัน 😊");
  });
}
window.addEventListener("load", () => {
  const loading = document.getElementById("loading");
  if (loading) {
    loading.style.display = "none";
  }
});