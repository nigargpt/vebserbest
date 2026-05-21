// 1. Təhlükələrə göz ikonu ilə baxmaq (Sadə xəbərdarlıq)
  const eyeIcons = document.querySelectorAll('.threat .fa-eye');
  
  eyeIcons.forEach(icon => {
    icon.style.cursor = 'pointer'; // Göz ikonuna klikləmək olacağını göstərmək üçün
    icon.addEventListener('click', function() {
      // Kliklənən hissədəki təhlükə adını tapırıq
      const threatTitle = this.parentElement.querySelector('h3').textContent;
      alert('Təhlükə detalları araşdırılır: ' + threatTitle);
    });
  });

  // 2. Zəiflikləri (Vulnerabilities) yamaqlamaq və həll etmək
  const patchButton = document.querySelector('.patching-buttun');
  const pendingButton = document.querySelector('.pending-button');

  // Patching düyməsi üçün funksiya
  if (patchButton) {
    patchButton.addEventListener('click', function() {
      this.textContent = 'Resolved';
      this.className = 'resolved-button'; // CSS-dəki resolved dizaynına keçir
      alert('SSH versiyası uğurla yeniləndi və yamaqlandı (Patched)!');
    });
  }

  // Pending düyməsi üçün funksiya
  if (pendingButton) {
    pendingButton.addEventListener('click', function() {
      let eminsiniz = confirm('Şifrə siyasətini gücləndirmək istəyirsiniz?');
      if (eminsiniz) {
        this.textContent = 'Resolved';
        this.className = 'resolved-button';
      }
    });
  }