document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnRegister");
  const msg = document.getElementById("r_msg");

  btn.addEventListener("click", async () => {
    const username = document.getElementById("r_username").value.trim();
    const password = document.getElementById("r_password").value.trim();
    const email = document.getElementById("r_email").value.trim();

    if (!username || !password) {
      msg.textContent = "⚠️ Preencha todos os campos obrigatórios.";
      msg.style.color = "red";
      return;
    }

    try {
      const response = await fetch("http://localhost/luxrp/api/register.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, email }),
      });

      // Se o PHP der erro (por exemplo, 500), evita crash no .json()
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.status === "success") {
        msg.textContent = "✅ " + data.message;
        msg.style.color = "#00ff88";

        // Redireciona pro login após sucesso
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1500);
      } else {
        msg.textContent = "❌ " + data.message;
        msg.style.color = "red";
      }
    } catch (error) {
      console.error("Erro:", error);
      msg.textContent = "Erro ao conectar com o servidor.";
      msg.style.color = "red";
    }
  });
});
