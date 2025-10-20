document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("luxUser"));
  const avatarInput = document.getElementById("avatar-input");
  const saveAvatarBtn = document.getElementById("save-avatar");
  const currentAvatar = document.getElementById("current-avatar");
  const postContent = document.getElementById("post-content");
  const postImage = document.getElementById("post-image");
  const postBtn = document.getElementById("post-btn");
  const feedList = document.getElementById("feed-list");
  const usernameDisplay = document.getElementById("profile-username");

  // --- VERIFICA LOGIN ---
  if (!user || !user.username) {
    alert("Você precisa estar logado para acessar o perfil!");
    window.location.href = "index.html";
    return;
  }

  usernameDisplay.textContent = user.username;

  // --- CARREGA AVATAR LOCAL ---
  const savedAvatar = localStorage.getItem(`avatar_${user.username}`);
  if (savedAvatar) {
    currentAvatar.src = savedAvatar;
  }

  // --- PRÉ-VISUALIZAR NOVO AVATAR ---
  avatarInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        currentAvatar.src = reader.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // --- SALVAR NOVO AVATAR ---
  saveAvatarBtn.addEventListener("click", () => {
    if (!currentAvatar.src) {
      alert("Selecione uma imagem primeiro!");
      return;
    }
    localStorage.setItem(`avatar_${user.username}`, currentAvatar.src);
    alert("Avatar atualizado com sucesso!");
  });

  // --- POSTAGENS ---
  const getPosts = () => {
    return JSON.parse(localStorage.getItem("luxPosts") || "[]");
  };

  const savePosts = posts => {
    localStorage.setItem("luxPosts", JSON.stringify(posts));
  };

  const renderFeed = () => {
    const posts = getPosts().filter(p => p.username === user.username);
    feedList.innerHTML = "";

    if (posts.length === 0) {
      feedList.innerHTML = "<p>Nenhuma postagem ainda...</p>";
      return;
    }

    posts.reverse().forEach(p => {
      const div = document.createElement("div");
      div.className = "feed-item";
      div.innerHTML = `
        <div class="feed-user">
          <img src="${p.avatar}" class="feed-avatar">
          <strong>${p.username}</strong>
          <span class="feed-date">${new Date(p.date).toLocaleString()}</span>
        </div>
        <p>${p.content}</p>
        ${p.image ? `<img src="${p.image}" class="feed-image">` : ""}
      `;
      feedList.appendChild(div);
    });
  };

  // --- PUBLICAR NOVO POST ---
  postBtn.addEventListener("click", () => {
    const text = postContent.value.trim();
    const file = postImage.files[0];
    if (!text && !file) {
      alert("Escreva algo ou adicione uma imagem antes de publicar!");
      return;
    }

    const posts = getPosts();

    const newPost = {
      username: user.username,
      avatar: currentAvatar.src || "img/avatar_default.png",
      content: text,
      image: "",
      date: new Date().toISOString()
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        newPost.image = reader.result;
        posts.push(newPost);
        savePosts(posts);
        postContent.value = "";
        postImage.value = "";
        renderFeed();
      };
      reader.readAsDataURL(file);
    } else {
      posts.push(newPost);
      savePosts(posts);
      postContent.value = "";
      renderFeed();
    }
  });

  // --- CARREGAR FEED AO ABRIR ---
  renderFeed();
});
