    document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Təhlükələri Süzgəcdən Keçirmə (Filter Threats)
    const filterBtn = document.querySelector('.filtrle');
    const logs = document.querySelectorAll('.cercive-melumat');

    if (filterBtn) {
      filterBtn.addEventListener('click', function() {
        // İstifadəçidən hansı dərəcəni görmək istədiyini soruşuruq
        const choice = prompt("Hansı təhlükə dərəcəsini görmək istəyirsiniz?\nSeçimlər: critical, high, medium, all");
        
        if (!choice) return; // İmtina edilibsə heç nə etmə
        
        const cleanChoice = choice.trim().toLowerCase();

        logs.forEach(log => {
          const tag = log.querySelector('.tag:not(.blocked):not(.monitor)');
          if (!tag) return;

          const severity = tag.textContent.trim().toLowerCase();

          if (cleanChoice === 'all' || cleanChoice === '') {
            log.style.display = 'block'; // Hamısını göstər
          } else if (severity === cleanChoice) {
            log.style.display = 'block'; // Seçiləni göstər
          } else {
            log.style.display = 'none';  // Uyğun gəlməyəni gizlət
          }
        });
      });
    }

    // 2. Statistik Kartlara Klik Effekti
    const statCards = document.querySelectorAll('.cards .card');
    statCards.forEach(card => {
      card.style.cursor = 'pointer'; // Kliklənə bilən olduğunu göstərmək üçün
      card.addEventListener('click', function() {
        const title = this.querySelector('.kart-ad').textContent;
        const count = this.querySelector('.say').textContent;
        const blockedPercent = this.querySelector('.faiz').textContent;

        alert(`Kateqoriya: ${title}\nÜmumi Hücum: ${count}\nBloklanma Nisbəti: ${blockedPercent}`);
      });
    });

    // 3. Proqres Barların Animasiyası (Top Attackers hissəsi üçün)
    // Səhifə açılan kimi barların enini vizual olaraq doldururuq
    const progressLines = document.querySelectorAll('.xett-fill');
    if (progressLines[0]) progressLines[0].style.width = '100%';
    if (progressLines[1]) progressLines[1].style.width = '99.8%';

    // Hücumçu İP-lərinə kliklədikdə haradan gəldiyini göstərmək
    const attackers = document.querySelectorAll('.hucumcu');
    attackers.forEach(attacker => {
      attacker.addEventListener('click', function() {
        const ip = this.querySelector('h3').textContent;
        const country = this.querySelector('p').textContent;
        console.log(`[CyberLab Audit] Tədqiq edilən İP: ${ip} (${country})`);
      });
    });

  });
