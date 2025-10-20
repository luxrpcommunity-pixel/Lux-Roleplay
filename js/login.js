function login() {
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value.trim();

  if (!user || !pass) {
    alert('Preencha todos os campos!');
    return;
  }

  // Envia os dados para o PHP
  fetch('api/login.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' // 👈 ESSENCIAL para o PHP ler o JSON
    },
    body: JSON.stringify({
      username: user,
      password: pass
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === 'success') {
      alert('✅ Login realizado com sucesso!\nBem-vindo, ' + data.username + '!');
      // Exemplo: redirecionar para o site principal
      // window.location.href = 'home.html';
    } else {
      alert('❌ ' + data.message);
    }
  })
  .catch(err => {
    console.error(err);
    alert('Erro ao conectar com o servidor.');
  });
}
