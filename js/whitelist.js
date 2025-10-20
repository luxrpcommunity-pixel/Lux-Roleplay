document.addEventListener("DOMContentLoaded", async () => {
  // --- Compatibilidade com login antigo ---
  let user = JSON.parse(localStorage.getItem("luxUser"));
  if (!user) {
    const username = localStorage.getItem("username");
    const isLogged = localStorage.getItem("isLoggedIn") === "true";
    if (isLogged && username) {
      user = { username };
      localStorage.setItem("luxUser", JSON.stringify(user)); // sincroniza o formato
    }
  }

  // --- Seletores ---
  const loginRequiredBox = document.getElementById("whitelist-login-required");
  const contentWrapper = document.getElementById("whitelist-content-wrapper");
  const startBox = document.getElementById("whitelist-start");
  const quizBox = document.getElementById("whitelist-quiz");
  const endBox = document.getElementById("whitelist-end");

  const startButton = document.getElementById("start-quiz");
  const recordButton = document.getElementById("record-button");
  const nextButton = document.getElementById("next-button");
  const reviewButton = document.getElementById("review-button");
  const goToWhatsappButton = document.getElementById("go-to-whatsapp");

  const micIcon = document.getElementById("mic-icon");
  const micStatus = document.getElementById("mic-status");
  const timerElement = document.getElementById("timer");

  const nomeInput = document.getElementById("nome-sobrenome");
  const userInput = document.getElementById("usuario-logado");
  const whatsappInput = document.getElementById("whatsapp-num");

  const progressFill = document.querySelector(".progress-fill");
  const questionText = document.getElementById("question-text");
  const scenarioTitle = document.getElementById("scenario-title");
  const questionNumber = document.getElementById("current-question-number");
  const stageNumber = document.getElementById("current-stage");

  let currentQuestion = 0;
  let isRecording = false;
  let mediaRecorder, audioChunks = [], audioBlobUrl = null;
  let timerInterval, recordingTime = 0;

  // --- Perguntas ---
  const perguntas = [
    { scenario: "Situação RP", text: "Você presencia um assalto. O que seu personagem faz?" },
    { scenario: "Conflito RP", text: "Explique o que é RDM e como evitar." },
    { scenario: "Ambiente", text: "O que você faria se encontrasse um bug no servidor?" },
    { scenario: "Interação", text: "Como se comportar durante uma abordagem policial?" },
    { scenario: "Emergência", text: "Explique como deve ser o papel de um paramédico." }
  ];

  // --- Verifica login ---
  if (user && user.username) {
    loginRequiredBox.style.display = "none";
    contentWrapper.classList.remove("hidden");
    userInput.value = user.username;
    document.getElementById("logged-in-username").textContent = user.username;
  } else {
    loginRequiredBox.style.display = "block";
    contentWrapper.classList.add("hidden");
    return;
  }

  // --- Timer ---
  const startTimer = () => {
    recordingTime = 0;
    timerInterval = setInterval(() => {
      recordingTime++;
      const m = String(Math.floor(recordingTime / 60)).padStart(2, "0");
      const s = String(recordingTime % 60).padStart(2, "0");
      timerElement.textContent = `${m}:${s}`;
    }, 1000);
  };
  const stopTimer = () => clearInterval(timerInterval);

  // --- Microfone ---
  async function setupMic() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
      mediaRecorder.onstop = () => {
        stopTimer();
        const blob = new Blob(audioChunks, { type: "audio/webm" });
        audioBlobUrl = URL.createObjectURL(blob);
        micStatus.textContent = "Gravação concluída!";
        micIcon.className = "fas fa-check-circle";
        reviewButton.classList.remove("hidden");
        nextButton.classList.remove("hidden");
        console.log("🎤 Áudio gravado:", blob);
      };
      return true;
    } catch {
      alert("⚠️ Permita o acesso ao microfone para continuar!");
      return false;
    }
  }

  // --- Quiz ---
  const showQuestion = () => {
    const q = perguntas[currentQuestion % perguntas.length];
    scenarioTitle.textContent = q.scenario;
    questionText.textContent = q.text;
    questionNumber.textContent = currentQuestion + 1;
    stageNumber.textContent = Math.ceil((currentQuestion + 1) / 5);
    progressFill.style.width = `${((currentQuestion + 1) / perguntas.length) * 100}%`;
  };

  const finishQuiz = () => {
    quizBox.classList.add("hidden");
    endBox.classList.remove("hidden");
    document.getElementById("final-status").textContent = "✅ Entrevista finalizada com sucesso!";
  };

  // --- Eventos ---
  startButton.addEventListener("click", async () => {
    if (!nomeInput.value.trim() || !whatsappInput.value.trim()) {
      alert("Preencha nome e WhatsApp para continuar.");
      return;
    }
    if (!(await setupMic())) return;
    startBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    currentQuestion = 0;
    showQuestion();
  });

  recordButton.addEventListener("click", () => {
    if (!mediaRecorder) return alert("Erro: microfone não configurado!");
    if (!isRecording) {
      audioChunks = [];
      mediaRecorder.start();
      isRecording = true;
      startTimer();
      micIcon.className = "fas fa-stop-circle";
      micStatus.textContent = "🎙️ Gravando...";
      recordButton.innerHTML = '<i class="fas fa-stop"></i> Parar';
    } else {
      mediaRecorder.stop();
      isRecording = false;
      recordButton.innerHTML = '<i class="fas fa-play"></i> Gravar Resposta';
    }
  });

  reviewButton.addEventListener("click", () => {
    if (!audioBlobUrl) return alert("Nenhum áudio gravado ainda!");
    const audio = new Audio(audioBlobUrl);
    audio.play();
    micStatus.textContent = "🔊 Reproduzindo resposta...";
  });

  nextButton.addEventListener("click", () => {
    if (isRecording) return alert("Finalize a gravação antes de avançar.");
    if (!audioBlobUrl) return alert("Grave sua resposta antes de ir para a próxima.");
    currentQuestion++;
    if (currentQuestion < perguntas.length) showQuestion();
    else finishQuiz();
    audioBlobUrl = null;
    reviewButton.classList.add("hidden");
    nextButton.classList.add("hidden");
  });

  goToWhatsappButton.addEventListener("click", () => {
    const num = "5579991000938";
    const msg = `*Nova whitelist finalizada - Lux Roleplay*%0A👤 Usuário: ${user.username}%0A📛 Nome: ${nomeInput.value}%0A📱 WhatsApp: ${whatsappInput.value}`;
    window.open(`https://wa.me/${num}?text=${msg}`, "_blank");
  });
});


