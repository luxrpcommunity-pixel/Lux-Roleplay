document.addEventListener("DOMContentLoaded", () => {
  const feedList = document.getElementById("feed-list");
  const storyBar = document.querySelector(".story-bar");
  const postBtn = document.getElementById("post-btn");
  const postContent = document.getElementById("post-content");
  const postImage = document.getElementById("post-image");

  // === Carregar Stories ===
  async function loadStories() {
    try {
      const res = await fetch("api/get_stories.php");
      const stories = await res.json();

      if (!stories || stories.length === 0) {
        storyBar.innerHTML = "<p class='no-story'>Nenhum story ativo.</p>";
        return;
      }

      storyBar.innerHTML = stories.map(s => `
        <div class="story">
          <img src="${s.image}" alt="story de ${s.username}">
          <span>${s.username}</span>
        </div>
      `).join('');
    } catch (err) {
      console.error("Erro ao carregar stories:", err);
      storyBar.innerHTML = "<p>Erro ao carregar stories.</p>";
    }
  }

  // === Carregar Feed ===
  async function loadPosts() {
    try {
      const res = await fetch("api/get_posts.php");
      const posts = await res.json();

      if (!posts || posts.length === 0) {
        feedList.innerHTML = "<p>Nenhuma postagem ainda...</p>";
        return;
      }

      feedList.innerHTML = posts.map(p => `
        <div class="feed-item">
          <div class="feed-header">
            <img src="${p.avatar}" class="feed-avatar">
            <div>
              <span class="feed-user">${p.username}</span><br>
              <small>${new Date(p.created_at).toLocaleString()}</small>
            </div>
          </div>
          <p class="feed-text">${p.content}</p>
          ${p.image ? `<img src="${p.image}" class="feed-image">` : ""}
          <div class="feed-actions">
            <button class="like-btn" data-id="${p.id}">
              <i class="fas fa-heart"></i> Curtir
            </button>
          </div>
        </div>
      `).join('');
    } catch (err) {
      console.error("Erro ao carregar feed:", err);
      feedList.innerHTML = "<p>Erro ao carregar postagens.</p>";
    }
  }

  // === Publicar novo post ===
  postBtn.addEventListener("click", async () => {
    const text = postContent.value.trim();
    const file = postImage.files[0];

    if (!text && !file) {
      alert("Digite algo ou adicione uma imagem para postar!");
      return;
    }

    const formData = new FormData();
    formData.append("content", text);
    if (file) formData.append("image", file);

    try {
      const res = await fetch("api/create_post.php", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      alert(data.message);

      if (data.status === "success") {
        postContent.value = "";
        postImage.value = "";
        loadPosts();
      }
    } catch (err) {
      console.error("Erro ao publicar:", err);
      alert("Erro ao publicar post.");
    }
  });

  // === Envio de Story ===
  const storyForm = document.getElementById("story-form");
  if (storyForm) {
    storyForm.addEventListener("submit", async e => {
      e.preventDefault();
      const formData = new FormData(e.target);

      try {
        const res = await fetch("api/upload_story.php", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        alert(data.message);

        if (data.status === "success") loadStories();
      } catch (err) {
        console.error("Erro ao enviar story:", err);
      }
    });
  }

  // === Inicialização ===
  loadStories();
  loadPosts();
});
