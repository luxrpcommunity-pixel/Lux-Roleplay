document.addEventListener("DOMContentLoaded", () => {
  const btnLogin = document.getElementById("btnLogin");
  const btnLogout = document.getElementById("btnLogout");
  const authSection = document.getElementById("authSection");
  const profileSection = document.getElementById("profileSection");
  const loginMsg = document.getElementById("login_msg");
  const userName = document.getElementById("userName");
  const userAvatar = document.getElementById("userAvatar");

  // =====================
  // LOGIN
  // =====================
  if (btnLogin) {
    btnLogin.addEventListener("click", async () => {
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;

      if (!username || !password) {
        loginMsg.textContent = "Preencha todos os campos.";
        loginMsg.style.color = "red";
        return;
      }

      try {
        const response = await fetch("api/login.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (data.status === "success") {
          loginMsg.textContent = "Login realizado com sucesso!";
          loginMsg.style.color = "#00ff88";

          localStorage.setItem("luxUser", JSON.stringify({ username: data.username }));

          showProfile(data.username);
        } else {
          loginMsg.textContent = data.message || "Usuário ou senha incorretos.";
          loginMsg.style.color = "red";
        }
      } catch (error) {
        loginMsg.textContent = "Erro ao conectar com o servidor.";
        loginMsg.style.color = "red";
      }
    });
  }

  // =====================
  // LOGOUT
  // =====================
  if (btnLogout) {
    btnLogout.addEventListener("click", () => {
      localStorage.removeItem("luxUser");
      authSection.style.display = "block";
      profileSection.style.display = "none";
    });
  }

  // =====================
  // MOSTRAR PERFIL
  // =====================
  function showProfile(username) {
    authSection.style.display = "none";
    profileSection.style.display = "block";
    userName.textContent = username;

    const savedAvatar = localStorage.getItem(`avatar_${username}`);
    const savedBorder = localStorage.getItem(`border_${username}`);

    if (savedAvatar) userAvatar.src = savedAvatar;
    if (savedBorder) userAvatar.style.borderColor = savedBorder;

    // Aguarda o botão aparecer no DOM antes de ligar o evento
    setTimeout(attachEditProfileEvent, 100);
  }

  // =====================
  // LOGIN SALVO
  // =====================
  const savedUser = localStorage.getItem("luxUser");
  if (savedUser) {
    const { username } = JSON.parse(savedUser);
    showProfile(username);
  }

  // =====================
  // FUNÇÃO DE MODAL
  // =====================
  function attachEditProfileEvent() {
    const btnEditProfile = document.getElementById("btnEditProfile");
    if (!btnEditProfile) {
      console.warn("⚠️ Botão de edição ainda não carregado.");
      return;
    }

    btnEditProfile.onclick = () => {
      const modal = document.createElement("div");
      modal.className = "profile-modal";
      modal.innerHTML = `
        <div class="modal-content">
          <h2>Personalizar Perfil</h2>
          <p>Escolha seu avatar e cor da borda</p>

          <div class="avatar-grid">
            <img src="img/avatars/avatar1.png" class="avatar-option" data-avatar="img/avatars/avatar1.png">
            <img src="img/avatars/avatar2.png" class="avatar-option" data-avatar="img/avatars/avatar2.png">
            <img src="img/avatars/avatar3.png" class="avatar-option" data-avatar="img/avatars/avatar3.png">
            <img src="img/avatars/avatar4.png" class="avatar-option" data-avatar="img/avatars/avatar4.png">
          </div>

          <h3 style="color:#00ffaa;margin-top:15px;">Cores de Borda</h3>
          <div class="border-colors">
            <div class="color-option" data-color="#00ff88" style="background:#00ff88;"></div>
            <div class="color-option" data-color="#00ffaa" style="background:#00ffaa;"></div>
            <div class="color-option" data-color="#ff4d4d" style="background:#ff4d4d;"></div>
            <div class="color-option" data-color="#0099ff" style="background:#0099ff;"></div>
            <div class="color-option" data-color="#ff00ff" style="background:#ff00ff;"></div>
          </div>

          <div class="modal-buttons">
            <button class="btn-save">Salvar</button>
            <button class="btn-close">Cancelar</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const avatarOptions = modal.querySelectorAll(".avatar-option");
      const colorOptions = modal.querySelectorAll(".color-option");

      avatarOptions.forEach(opt => {
        opt.addEventListener("click", () => {
          avatarOptions.forEach(o => o.classList.remove("selected"));
          opt.classList.add("selected");
        });
      });

      colorOptions.forEach(opt => {
        opt.addEventListener("click", () => {
          colorOptions.forEach(o => o.classList.remove("selected"));
          opt.classList.add("selected");
        });
      });

      modal.querySelector(".btn-save").addEventListener("click", () => {
        const selectedAvatar = modal.querySelector(".avatar-option.selected");
        const selectedColor = modal.querySelector(".color-option.selected");
        const user = JSON.parse(localStorage.getItem("luxUser"));
        if (!user || !user.username) return;

        if (selectedAvatar) {
          localStorage.setItem(`avatar_${user.username}`, selectedAvatar.dataset.avatar);
          userAvatar.src = selectedAvatar.dataset.avatar;
        }
        if (selectedColor) {
          localStorage.setItem(`border_${user.username}`, selectedColor.dataset.color);
          userAvatar.style.borderColor = selectedColor.dataset.color;
        }

        modal.remove();
      });

      modal.querySelector(".btn-close").addEventListener("click", () => modal.remove());
    };
  }
});
