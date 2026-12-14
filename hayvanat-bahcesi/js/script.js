const animalsData = [
    {
        id: 1,
        name: "Afrika Aslanı",
        category: "memeliler",
        categoryLabel: "Memeliler",
        emoji: "🦁",
        habitat: "Sahra Altı Afrika Savanları",
        diet: "Etçil",
        status: "Hassas (VU)",
        shortDesc: "Sürü halinde yaşayan tek büyük kedi türüdür. Güçlü kükremeleri 8 km uzaktan duyulabilir.",
        details: "Afrika aslanları sosyal gruplar (sürüler) halinde yaşar. Dişiler genellikle birlikte avlanırken, erkekler sürünün bölgesini korur. Parkımızda geniş savana temalı açık alanda yaşamaktadırlar."
    },
    {
        id: 2,
        name: "Kral Penguen",
        category: "kuslar",
        categoryLabel: "Kuşlar",
        emoji: "🐧",
        habitat: "Antarktika Çevresi Adalar",
        diet: "Balık ve Kрил",
        status: "Asgari Endişe (LC)",
        shortDesc: "İmparator penguenden sonra dünyadaki en büyük ikinci penguen türüdür.",
        details: "Mükemmel yüzücülerdir ve 300 metreden daha derine dalabilirler. Özel iklimlendirilmiş kutup alanımızda su altı izleme tünelinden yüzüşlerini izleyebilirsiniz."
    },
    {
        id: 3,
        name: "Zürafa",
        category: "memeliler",
        categoryLabel: "Memeliler",
        emoji: "🦒",
        habitat: "Doğu ve Güney Afrika",
        diet: "Otçul (Akasya yaprakları)",
        status: "Hassas (VU)",
        shortDesc: "5.5 metreye ulaşan boylarıyla karada yaşayan en uzun memelilerdir.",
        details: "Uzun boyunları sayesinde diğer otçulların ulaşamadığı yüksek ağaç dallarıyla beslenirler. Her zürafanın kürk deseni tıpkı insan parmak izi gibi benzersizdir."
    },
    {
        id: 4,
        name: "Dev Aldabra Kaplumbağası",
        category: "surungenler",
        categoryLabel: "Sürüngenler",
        emoji: "🐢",
        habitat: "Seyşeller - Aldabra Atolü",
        diet: "Otçul",
        status: "Hassas (VU)",
        shortDesc: "150 yıldan fazla yaşayabilen, dünyanın en büyük kara kaplumbağalarından biridir.",
        details: "Yavaş hareket etmeleri ve sakin doğalarıyla bilinirler. Sıcak iklim seramızda yıl boyunca ideal sıcaklık ve nem ortamında bakılmaktadırlar."
    },
    {
        id: 5,
        name: "Kırmızı Ara Papağanı",
        category: "kuslar",
        categoryLabel: "Kuşlar",
        emoji: "🦜",
        habitat: "Orta ve Güney Amerika Yağmur Ormanları",
        diet: "Meyve, Tohum ve Kuruyemiş",
        status: "Asgari Endişe (LC)",
        shortDesc: "Parlak kırmızı, sarı ve mavi tüyleriyle yağmur ormanlarının en renkli sakinleridir.",
        details: "Son derece zeki ve sosyal kuşlardır. Güçlü gagalarıyla en sert kabuklu yemişleri bile kolayca kırabilirler."
    },
    {
        id: 6,
        name: "Yeşil İguana",
        category: "surungenler",
        categoryLabel: "Sürüngenler",
        emoji: "🦎",
        habitat: "Orta ve Güney Amerika",
        diet: "Otçul",
        status: "Asgari Endişe (LC)",
        shortDesc: "Ağaç tepelerinde yaşamaya uyum sağlamış, kuyruklarıyla denge kuran iri kertenkelelerdir.",
        details: "Tehlike hissettiklerinde ağaçlardan suya atlayıp ustalıkla yüzebilirler. Tropik sürüngen evimizde doğal bitki örtüsü arasında gözlemlenebilirler."
    }
];

const animalsGrid = document.getElementById("animalsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("animalModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

// Hayvan kartlarını oluşturma
function renderAnimals(filter = "all") {
    animalsGrid.innerHTML = "";
    const filtered = filter === "all" 
        ? animalsData 
        : animalsData.filter(animal => animal.category === filter);

    filtered.forEach(animal => {
        const card = document.createElement("div");
        card.className = "animal-card";
        card.innerHTML = `
            <div class="animal-emoji-banner">${animal.emoji}</div>
            <div class="animal-body">
                <span class="animal-tag">${animal.categoryLabel}</span>
                <h3>${animal.name}</h3>
                <p>${animal.shortDesc}</p>
                <button class="details-btn" onclick="openAnimalModal(${animal.id})">Detayları Gör</button>
            </div>
        `;
        animalsGrid.appendChild(card);
    });
}

// Filtre butonları
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderAnimals(btn.dataset.filter);
    });
});

// Modal açma
function openAnimalModal(id) {
    const animal = animalsData.find(a => a.id === id);
    if (!animal) return;

    modalBody.innerHTML = `
        <div style="font-size: 3.5rem; margin-bottom: 10px;">${animal.emoji}</div>
        <span class="animal-tag">${animal.categoryLabel}</span>
        <h2 style="margin-bottom: 12px; color: #1b4332;">${animal.name}</h2>
        <p style="margin-bottom: 16px; color: #4b5563;">${animal.details}</p>
        <div style="background: #f4f7f5; padding: 14px; border-radius: 8px; font-size: 0.92rem;">
            <p><strong>🌍 Doğal Yaşam Alanı:</strong> ${animal.habitat}</p>
            <p><strong>🥗 Beslenme Şekli:</strong> ${animal.diet}</p>
            <p><strong>🛡️ Koruma Durumu:</strong> ${animal.status}</p>
        </div>
    `;
    modal.classList.add("open");
}

closeModal.addEventListener("click", () => modal.classList.remove("open"));
window.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
});

// Bilet Hesaplayıcı
const tickets = { adult: 1, child: 0, infant: 0 };
const prices = { adult: 250, child: 150, infant: 0 };

function updateTicket(type, change) {
    if (tickets[type] + change >= 0) {
        tickets[type] += change;
        document.getElementById(`${type}Count`).textContent = tickets[type];
        const total = (tickets.adult * prices.adult) + (tickets.child * prices.child);
        document.getElementById("totalPrice").textContent = `${total} ₺`;
    }
}

document.getElementById("reserveBtn").addEventListener("click", () => {
    const totalCount = tickets.adult + tickets.child + tickets.infant;
    const msg = document.getElementById("reservationMsg");
    if (totalCount === 0) {
        msg.style.color = "#e07a5f";
        msg.textContent = "Lütfen en az 1 bilet seçiniz.";
        return;
    }
    msg.style.color = "#2d6a4f";
    msg.textContent = `✅ ${totalCount} kişilik ön rezervasyonunuz oluşturuldu! Gişede kodunuzu gösterebilirsiniz.`;
});

// Mobil Menü
document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

// İlk yükleme
renderAnimals();
