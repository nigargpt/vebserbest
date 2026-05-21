
  document.addEventListener('DOMContentLoaded', function() {
    
    // 1. API Key Kopyalama Funksiyası
    const copyBtn = document.querySelector('.btn-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', function() {
        // Normalda gizli dəyər kopyalanır, bura nümunə xüsusi bir key mətni əlavə etdik
        const fakeApiKey = "cl_live_9873491283hjasdh12398"; 
        
        navigator.clipboard.writeText(fakeApiKey).then(() => {
          const originalText = this.textContent;
          this.textContent = 'Copied!';
          this.style.backgroundColor = '#22c55e'; // Yaşıl rəng vizual effekt üçün
          this.style.color = '#fff';
          
          setTimeout(() => {
            this.textContent = originalText;
            this.style.backgroundColor = '';
            this.style.color = '';
          }, 2000);
        }).catch(err => {
          alert('Kopyalama zamanı xəta baş verdi.');
        });
      });
    }

    // 2. Yeni API Key Yaradılması
    const generateBtn = document.querySelector('.btn-outline');
    if (generateBtn) {
      generateBtn.addEventListener('click', function() {
        const eminsiniz = confirm('Yeni API açarı yaratmaq istədiyinizdən əminsiniz? Köhnə açar etibarsız sayılacaq.');
        if (eminsiniz) {
          alert('Yeni API açarı uğurla yaradıldı və aktivləşdirildi.');
        }
      });
    }

    // 3. Dəyişiklikləri Yadda Saxlamaq (Save Changes)
    const saveBtn = document.querySelector('.btn-primary');
    if (saveBtn) {
      saveBtn.addEventListener('click', function() {
        // Səhifədəki inputlardan məlumatları oxuyuruq
        const fullName = document.querySelector('input[type="text"]').value;
        const email = document.querySelector('input[type="email"]').value;
        const region = document.querySelector('select').value;

        // Burada istifadəçiyə dinamik mesaj göstərilir
        alert(`Uğurlu! Tənzimləmələr yadda saxlanıldı.\nİstifadəçi: ${fullName}\nRegion: ${region}`);
      });
    }

    // 4. Toggle (Açarların) Vəziyyətinin İzlənməsi
    const toggles = document.querySelectorAll('.toggle input[type="checkbox"]');
    toggles.forEach(toggle => {
      toggle.addEventListener('change', function() {
        const settingName = this.closest('.setting-row').querySelector('.setting-title').textContent;
        const status = this.checked ? "aktiv edildi" : "deaktiv edildi";
        console.log(`[CyberLab Settings] ${settingName} parametrisi ${status}.`);
      });
    });

  });