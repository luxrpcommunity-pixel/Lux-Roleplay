document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const res = await fetch("api/staff_login.php", { method: "POST", body: formData });
  const data = await res.json();

  const msg = document.getElementById("msg");
  msg.textContent = data.mensagem || "";
  msg.style.color = data.status === "sucesso" ? "lime" : "red";

  if (data.status === "sucesso") {
    setTimeout(() => window.location.href = "painel_sugestoes.php", 800);
  }
});
