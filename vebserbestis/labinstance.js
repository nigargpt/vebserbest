// 1. Kartların idarə edilməsi (Start/Stop və Silmə funksiyaları)
    const instancesList = document.querySelector('.instances-list');

    instancesList.addEventListener('click', function(e) {
        // Kliklənən elementin ən yaxınındakı əsas kartı tapırıq
        const card = e.target.closest('.instance-card');
        if (!card) return;

        const badge = card.querySelector('.status-badge');
        const actionBtn = card.querySelector('.btn-action');

        // STOP düyməsinə kliklədikdə
        if (e.target.closest('.btn-stop')) {
            badge.textContent = 'stopped';
            badge.className = 'status-badge status-stopped';
            actionBtn.className = 'btn-action btn-start';
            actionBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start';
        } 
        // START düyməsinə kliklədikdə
        else if (e.target.closest('.btn-start')) {
            badge.textContent = 'running';
            badge.className = 'status-badge status-running';
            actionBtn.className = 'btn-action btn-stop';
            actionBtn.innerHTML = '<i class="fa-regular fa-square"></i> Stop';
        }
        // SİLMƏ (Zibil qutusu) düyməsinə kliklədikdə
        else if (e.target.closest('.btn-icon')) {
            if (confirm('Bu laboratoriyanı silmək istədiyinizdən əminsiniz?')) {
                card.remove();
            }
        }
    });

    // 2. "New Instance" düyməsinə klikləyəndə sadə bir xəbərdarlıq pəncərəsi (Primitiv reaksiya)
    document.querySelector('.btn-new-instance').addEventListener('click', () => {
        alert('Yeni laboratoriya qurulması başladıldı...');
    });