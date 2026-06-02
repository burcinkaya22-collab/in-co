// Sayfa tamamen yüklendikten sonra kodların çalışmasını sağlıyoruz
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. HTML'deki Formu ve Hata Mesajı Kutusunu Seçiyoruz
    const contactForm = document.getElementById("coffee-contact-form");
    const errorBox = document.getElementById("error-message");

    // Form gönderilmeye çalışıldığında (Submit olunca) bu fonksiyon çalışacak
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            
            // Sayfanın otomatik olarak yenilenmesini engelliyoruz (JS ile kontrol etmek için)
            event.preventDefault();

            // 2. Formdaki Input Değerlerini Alıyoruz ve Boşlukları Temizliyoruz (.trim())
            const username = document.getElementById("username").value.trim();
            const useremail = document.getElementById("useremail").value.trim();
            const userphone = document.getElementById("userphone").value.trim();
            const subject = document.getElementById("subject").value;
            const message = document.getElementById("message").value.trim();

            // Hata mesajlarını toplayacağımız bir dizi (Array) oluşturuyoruz
            let errorMessages = [];

            // 3. ÖDEV KURALI: Gelişmiş Form Doğrulama (Validation) Kontrolleri
            
            // İsim Kontrolü
            if (username === "") {
                errorMessages.push("Lütfen adınızı ve soyadınızı giriniz.");
            } else if (username.length < 3) {
                errorMessages.push("Adınız en az 3 karakter olmalıdır.");
            }

            // E-posta Kontrolü (Basit ve anlaşılır regex kontrolü)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (useremail === "") {
                errorMessages.push("Lütfen e-posta adresinizi giriniz.");
            } else if (!emailRegex.test(useremail)) {
                errorMessages.push("Geçersiz bir e-posta formatı girdiniz.");
            }

            // Telefon Kontrolü
            if (userphone === "") {
                errorMessages.push("Lütfen telefon numaranızı giriniz.");
            }

            // Konu Seçimi Kontrolü
            if (subject === "") {
                errorMessages.push("Lütfen iletişim amacınızı seçiniz.");
            }

            // Mesaj Alanı Kontrolü
            if (message === "") {
                errorMessages.push("Lütfen mesaj alanını boş bırakmayınız.");
            } else if (message.length < 10) {
                errorMessages.push("Mesajınız kendinizi ifade edebilmeniz için en az 10 karakter olmalıdır.");
            }

            // 4. Sonuçları Ekranda Gösterme
            if (errorMessages.length > 0) {
                // Eğer hata varsa: Hata kutusunu görünür yap ve mesajları yazdır
                errorBox.style.display = "block";
                errorBox.style.backgroundColor = "#ffdddd"; // Hafif kırmızı arka plan
                errorBox.style.color = "#8b0000";           // Koyu kırmızı yazı
                errorBox.style.border = "1px solid #8b0000";
                
                // Hataları alt alta listeliyoruz
                errorBox.innerHTML = errorMessages.join("<br>");
            } else {
                // Eğer HATA YOKSA: Başarılı mesajı göster ve formu temizle
                errorBox.style.display = "block";
                errorBox.style.backgroundColor = "#ddffdd"; // Hafif yeşil arka plan
                errorBox.style.color = "#006400";           // Koyu yeşil yazı
                errorBox.style.border = "1px solid #006400";
                
                errorBox.innerHTML = "✨ Harika! Mesajınız başarıyla alındı. Sizinle en kısa sürede iletişime geçeceğiz.";
                
                // Formu tamamen sıfırla (Temizle)
                contactForm.reset();
            }
        });
    }

    // ==========================================================================
    // ÖDEV MADDE 8: Ekstra JS Fonksiyonu (Hakkımızda Sayfası Akordeon Menüsü)
    // ==========================================================================
    const accordions = document.querySelectorAll(".accordion");
    
    accordions.forEach(acc => {
        acc.addEventListener("click", function() {
            // Aktif sınıfını aç/kapat
            this.classList.toggle("active");
            
            // Açılır panel alanını bul ve yüksekliğini ayarla
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
                this.querySelector("span").textContent = "+";
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
                this.querySelector("span").textContent = "-";
            }
        });
    });
   
    // ==========================================================================
    // AYDINLIK / KOYU MOD GEÇİŞ KODU
    // ==========================================================================
    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function() {
            // body etiketine .light-mode sınıfını ekle veya varsa kaldır (toggle)
            document.body.classList.toggle("light-mode");
            
            // Butonun üzerindeki yazıyı duruma göre dinamik olarak değiştiriyoruz
            if (document.body.classList.contains("light-mode")) {
                themeToggleBtn.textContent = "🌙 Koyu Mod";
            } else {
                themeToggleBtn.textContent = "☀️ Aydınlık Mod";
            }
        });
    }

});