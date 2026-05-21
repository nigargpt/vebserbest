    // 1. Menyuda kliklənən elementi aktiv etmək (Sadə klik funksiyası)
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Əgər fərqli səhifələrə keçid etmirsənsə, keçidi dayandırıb aktivliyi dəyişir:
            // e.preventDefault(); 
            
            // Əvvəlki aktiv linkdən klassı silirik
            document.querySelector('.nav-link.active').classList.remove('active');
            // Kliklənən linkə aktiv klassı veririk
            this.classList.add('active');
        });
    });

    // 2. Aktiv laboratoriya və bloklanan təhlükə sayını hər 3 saniyədən bir primitiv şəkildə dəyişmək
    const statsValues = document.querySelectorAll('.stat-card .value');
    
    setInterval(() => {
        // Birinci kart: Aktiv Lab sayı (Məsələn: 12)
        let activeLabs = parseInt(statsValues[0].innerText);
        // Təsadüfi olaraq ya 1 artır, ya 1 azalır
        statsValues[0].innerText = activeLabs + (Math.random() > 0.5 ? 1 : -1);

        // Üçüncü kart: Bloklanan təhlükələr (Məsələn: 1,247)
        let threats = parseInt(statsValues[2].innerText.replace(',', ''));
        // Hər dəfə üstünə təsadüfi 1 və ya 2 təhlükə bloku gəlir
        statsValues[2].innerText = (threats + Math.floor(Math.random() * 2) + 1).toLocaleString();
    }, 3000);
