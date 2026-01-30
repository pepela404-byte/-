const translations = {
    ka: { title: "PHONE COMPARATOR", sub: "შეადარე სმარტფონები მარტივად", search: "მოძებნე...", disp: "ეკრანი", cpu: "პროცესორი", ram: "RAM", mem: "მეხსიერება", bat: "ბატარეა", price: "ფასი", compare: "შედარება" },
    en: { title: "PHONE COMPARATOR", sub: "Compare Phones Easily", search: "Search...", disp: "Display", cpu: "Processor", ram: "RAM", mem: "Memory", bat: "Battery", price: "Price", compare: "Compare" }
};

let phones = [], selected = [], lang = 'ka';

async function loadData() {
    try {
        const res = await fetch('data.json');
        phones = res.ok ? await res.json() : backupPhones;
    } catch { phones = backupPhones; }
    renderPhones(phones);
}

function renderPhones(list) {
    const grid = document.getElementById('phoneGrid');
    if (!grid) return;
    grid.innerHTML = list.map(p => `
        <div class="card ${selected.includes(p.id) ? 'selected' : ''}" onclick="toggleSelect(${p.id})">
            <p style="color: var(--accent); font-size: 0.7rem; font-weight:bold; margin:0;">${p.brand}</p>
            <h3 style="margin: 5px 0;">${p.model}</h3>
            <img src="${p.img}" alt="${p.model}" onerror="this.src='https://via.placeholder.com/150'">
            <div style="text-align: left; font-size: 0.85rem; margin-top: 10px;">
                <p><b>${translations[lang].disp}:</b> ${p.disp}</p>
                <p><b>${translations[lang].ram}:</b> ${p.ram}</p>
                <p><b>${translations[lang].price}:</b> ${p.price}</p>
            </div>
        </div>`).join('');
}

function toggleSelect(id) {
    const idx = selected.indexOf(id);
    if (idx > -1) selected.splice(idx, 1);
    else if (selected.length < 3) selected.push(id);
    else alert(lang === 'ka' ? "მაქსიმუმ 3 მოდელი!" : "Max 3 models!");

    const btn = document.getElementById('compareBtn');
    btn.style.display = selected.length > 0 ? 'block' : 'none';
    btn.innerText = `${translations[lang].compare} (${selected.length})`;
    renderPhones(phones);
}

document.getElementById('compareBtn').onclick = () => {
    document.getElementById('home-page').classList.add('hidden');
    document.getElementById('compare-page').classList.remove('hidden');
    
    const selData = phones.filter(p => selected.includes(p.id));
    const specs = ['disp', 'ram', 'mem', 'cpu', 'bat', 'price'];

    let tableHTML = `<table><tr><th>პარამეტრი</th>`;
    for (let p of selData) {
        tableHTML += `<th>${p.model}</th>`;
    }
    tableHTML += `</tr>`;

    for (let s of specs) {
        tableHTML += `<tr><td class="spec-name">${translations[lang][s]}</td>`;
        for (let p of selData) {
            tableHTML += `<td>${p[s] || '-'}</td>`;
        }
        tableHTML += `</tr>`;
    }
    document.getElementById('compareContent').innerHTML = tableHTML + `</table>`;
};

document.getElementById('search').oninput = (e) => {
    const text = e.target.value.toLowerCase();
    
    const found = phones.filter(p => {
        return p.model.toLowerCase().includes(text) || 
               p.brand.toLowerCase().includes(text);
    });
    
    renderPhones(found);
};

document.getElementById('themeToggle').onclick = () => {
    document.body.classList.toggle('dark');
};

document.getElementById('langToggle').onclick = () => {
    lang = lang === 'ka' ? 'en' : 'ka';
    document.getElementById('langToggle').innerText = lang.toUpperCase();
    
    document.getElementById('txt-title').innerText = translations[lang].title;
    document.getElementById('txt-subtitle').innerText = translations[lang].sub; // აქ იყო შეცდომა
    document.getElementById('search').placeholder = translations[lang].search;
    
    renderPhones(phones);
};

loadData();