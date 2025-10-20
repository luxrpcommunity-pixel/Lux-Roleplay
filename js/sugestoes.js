document.getElementById("sugestaoForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const titulo = document.getElementById("titulo").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();
  const statusMsg = document.getElementById("statusMsg");

  if (!nome || !titulo || !mensagem) {
    statusMsg.textContent = "Por favor, preencha todos os campos.";
    statusMsg.className = "error";
    return;
  }

  // 🔗 Seu webhook do Discord
  const webhookURL = "https://discord.com/api/webhooks/1428823107207954578/2OBtX45tATDM8-q8vAS5qsYIFncC7N8Z86Ai2tZlPuOMajDOaJeSr_H_eB3jjilH2x21";

  const payload = {
    embeds: [{
      title: `💡 Nova Sugestão — ${titulo}`,
      color: 65280, // verde neon
      fields: [
        { name: "👤 Enviado por", value: nome, inline: true },
        { name: "📝 Sugestão", value: mensagem }
      ],
      footer: { text: "LUX Roleplay — Sistema de Sugestões" },
      timestamp: new Date()
    }]
  };

  try {
    const response = await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      statusMsg.textContent = "✅ Sugestão enviada com sucesso!";
      statusMsg.className = "success";
      document.getElementById("sugestaoForm").reset();
    } else {
      throw new Error("Erro ao enviar.");
    }
  } catch (err) {
    statusMsg.textContent = "❌ Falha ao enviar sugestão. Tente novamente.";
    statusMsg.className = "error";
  }
});
