/* =========================================
   SNBP 2026 Dashboard — app.js
   ========================================= */

'use strict';

/* ---- DATA ---- */
const PTN_DATA = [
  {kode:'111',nama:'Universitas Syiah Kuala',kota:'Kota Banda Aceh',prov:'Aceh',pulau:'Sumatera'},
  {kode:'112',nama:'Universitas Malikussaleh',kota:'Kab. Aceh Utara',prov:'Aceh',pulau:'Sumatera'},
  {kode:'113',nama:'Universitas Teuku Umar',kota:'Kab. Aceh Barat',prov:'Aceh',pulau:'Sumatera'},
  {kode:'114',nama:'Universitas Samudra',kota:'Kota Langsa',prov:'Aceh',pulau:'Sumatera'},
  {kode:'115',nama:'ISBI Aceh',kota:'Kab. Aceh Besar',prov:'Aceh',pulau:'Sumatera'},
  {kode:'121',nama:'Universitas Sumatera Utara',kota:'Kota Medan',prov:'Sumatera Utara',pulau:'Sumatera'},
  {kode:'122',nama:'Universitas Negeri Medan',kota:'Kota Medan',prov:'Sumatera Utara',pulau:'Sumatera'},
  {kode:'131',nama:'Universitas Riau',kota:'Kota Pekanbaru',prov:'Riau',pulau:'Sumatera'},
  {kode:'133',nama:'Universitas Maritim Raja Ali Haji',kota:'Kota Tanjungpinang',prov:'Kepulauan Riau',pulau:'Sumatera'},
  {kode:'141',nama:'Universitas Andalas',kota:'Kota Padang',prov:'Sumatera Barat',pulau:'Sumatera'},
  {kode:'142',nama:'Universitas Negeri Padang',kota:'Kota Padang',prov:'Sumatera Barat',pulau:'Sumatera'},
  {kode:'143',nama:'ISI Padang Panjang',kota:'Kota Padang Panjang',prov:'Sumatera Barat',pulau:'Sumatera'},
  {kode:'151',nama:'Universitas Jambi',kota:'Kab. Muaro Jambi',prov:'Jambi',pulau:'Sumatera'},
  {kode:'161',nama:'Universitas Bengkulu',kota:'Kota Bengkulu',prov:'Bengkulu',pulau:'Sumatera'},
  {kode:'171',nama:'Universitas Sriwijaya',kota:'Kab. Ogan Ilir',prov:'Sumatera Selatan',pulau:'Sumatera'},
  {kode:'181',nama:'Universitas Bangka Belitung',kota:'Kab. Bangka',prov:'Bangka Belitung',pulau:'Sumatera'},
  {kode:'191',nama:'Universitas Lampung',kota:'Kota Bandar Lampung',prov:'Lampung',pulau:'Sumatera'},
  {kode:'192',nama:'Institut Teknologi Sumatera',kota:'Kab. Lampung Selatan',prov:'Lampung',pulau:'Sumatera'},
  {kode:'311',nama:'Universitas Sultan Ageng Tirtayasa',kota:'Kab. Serang',prov:'Banten',pulau:'Jawa'},
  {kode:'321',nama:'Universitas Indonesia',kota:'Kota Jakarta Pusat',prov:'DKI Jakarta',pulau:'Jawa'},
  {kode:'323',nama:'Universitas Negeri Jakarta',kota:'Kota Jakarta Timur',prov:'DKI Jakarta',pulau:'Jawa'},
  {kode:'324',nama:'UPN "Veteran" Jakarta',kota:'Kota Jakarta Selatan',prov:'DKI Jakarta',pulau:'Jawa'},
  {kode:'331',nama:'Universitas Singaperbangsa Karawang',kota:'Kab. Karawang',prov:'Jawa Barat',pulau:'Jawa'},
  {kode:'332',nama:'Institut Teknologi Bandung',kota:'Kota Bandung',prov:'Jawa Barat',pulau:'Jawa'},
  {kode:'333',nama:'Universitas Padjadjaran',kota:'Kab. Sumedang',prov:'Jawa Barat',pulau:'Jawa'},
  {kode:'334',nama:'Universitas Pendidikan Indonesia',kota:'Kota Bandung',prov:'Jawa Barat',pulau:'Jawa'},
  {kode:'335',nama:'ISBI Bandung',kota:'Kota Bandung',prov:'Jawa Barat',pulau:'Jawa'},
  {kode:'341',nama:'Institut Pertanian Bogor',kota:'Kab. Bogor',prov:'Jawa Barat',pulau:'Jawa'},
  {kode:'342',nama:'Universitas Siliwangi',kota:'Kota Tasikmalaya',prov:'Jawa Barat',pulau:'Jawa'},
  {kode:'351',nama:'Universitas Jenderal Soedirman',kota:'Kab. Banyumas',prov:'Jawa Tengah',pulau:'Jawa'},
  {kode:'352',nama:'Universitas Tidar',kota:'Kota Magelang',prov:'Jawa Tengah',pulau:'Jawa'},
  {kode:'353',nama:'Universitas Sebelas Maret',kota:'Kota Surakarta',prov:'Jawa Tengah',pulau:'Jawa'},
  {kode:'354',nama:'ISI Surakarta',kota:'Kota Surakarta',prov:'Jawa Tengah',pulau:'Jawa'},
  {kode:'355',nama:'Universitas Diponegoro',kota:'Kota Semarang',prov:'Jawa Tengah',pulau:'Jawa'},
  {kode:'356',nama:'Universitas Negeri Semarang',kota:'Kota Semarang',prov:'Jawa Tengah',pulau:'Jawa'},
  {kode:'361',nama:'Universitas Gadjah Mada',kota:'Kab. Sleman',prov:'D.I. Yogyakarta',pulau:'Jawa'},
  {kode:'362',nama:'Universitas Negeri Yogyakarta',kota:'Kab. Sleman',prov:'D.I. Yogyakarta',pulau:'Jawa'},
  {kode:'363',nama:'UPN "Veteran" Yogyakarta',kota:'Kab. Sleman',prov:'D.I. Yogyakarta',pulau:'Jawa'},
  {kode:'364',nama:'ISI Yogyakarta',kota:'Kab. Bantul',prov:'D.I. Yogyakarta',pulau:'Jawa'},
  {kode:'371',nama:'Universitas Jember',kota:'Kab. Jember',prov:'Jawa Timur',pulau:'Jawa'},
  {kode:'372',nama:'Universitas Brawijaya',kota:'Kota Malang',prov:'Jawa Timur',pulau:'Jawa'},
  {kode:'373',nama:'Universitas Negeri Malang',kota:'Kota Malang',prov:'Jawa Timur',pulau:'Jawa'},
  {kode:'381',nama:'Universitas Airlangga',kota:'Kota Surabaya',prov:'Jawa Timur',pulau:'Jawa'},
  {kode:'382',nama:'Institut Teknologi Sepuluh Nopember',kota:'Kota Surabaya',prov:'Jawa Timur',pulau:'Jawa'},
  {kode:'383',nama:'Universitas Negeri Surabaya',kota:'Kota Surabaya',prov:'Jawa Timur',pulau:'Jawa'},
  {kode:'384',nama:'Universitas Trunojoyo Madura',kota:'Kab. Bangkalan',prov:'Jawa Timur',pulau:'Jawa'},
  {kode:'385',nama:'UPN "Veteran" Jawa Timur',kota:'Kota Surabaya',prov:'Jawa Timur',pulau:'Jawa'},
  {kode:'511',nama:'Universitas Tanjungpura',kota:'Kota Pontianak',prov:'Kalimantan Barat',pulau:'Kalimantan'},
  {kode:'521',nama:'Universitas Palangkaraya',kota:'Kota Palangkaraya',prov:'Kalimantan Tengah',pulau:'Kalimantan'},
  {kode:'531',nama:'Universitas Lambung Mangkurat',kota:'Kota Banjarmasin',prov:'Kalimantan Selatan',pulau:'Kalimantan'},
  {kode:'541',nama:'Universitas Mulawarman',kota:'Kota Samarinda',prov:'Kalimantan Timur',pulau:'Kalimantan'},
  {kode:'542',nama:'Institut Teknologi Kalimantan',kota:'Kota Balikpapan',prov:'Kalimantan Timur',pulau:'Kalimantan'},
  {kode:'551',nama:'Universitas Borneo Tarakan',kota:'Kota Tarakan',prov:'Kalimantan Utara',pulau:'Kalimantan'},
  {kode:'611',nama:'Universitas Udayana',kota:'Kab. Badung',prov:'Bali',pulau:'Bali & Nusa Tenggara'},
  {kode:'612',nama:'Universitas Pendidikan Ganesha',kota:'Kab. Buleleng',prov:'Bali',pulau:'Bali & Nusa Tenggara'},
  {kode:'613',nama:'ISI Bali',kota:'Kota Denpasar',prov:'Bali',pulau:'Bali & Nusa Tenggara'},
  {kode:'621',nama:'Universitas Mataram',kota:'Kota Mataram',prov:'Nusa Tenggara Barat',pulau:'Bali & Nusa Tenggara'},
  {kode:'631',nama:'Universitas Nusa Cendana',kota:'Kota Kupang',prov:'Nusa Tenggara Timur',pulau:'Bali & Nusa Tenggara'},
  {kode:'632',nama:'Universitas Timor',kota:'Kab. TTU',prov:'Nusa Tenggara Timur',pulau:'Bali & Nusa Tenggara'},
  {kode:'711',nama:'Universitas Hasanuddin',kota:'Kota Makassar',prov:'Sulawesi Selatan',pulau:'Sulawesi'},
  {kode:'712',nama:'Universitas Negeri Makassar',kota:'Kota Makassar',prov:'Sulawesi Selatan',pulau:'Sulawesi'},
  {kode:'718',nama:'Institut Teknologi BJ. Habibie',kota:'Kota Parepare',prov:'Sulawesi Selatan',pulau:'Sulawesi'},
  {kode:'721',nama:'Universitas Sam Ratulangi',kota:'Kota Manado',prov:'Sulawesi Utara',pulau:'Sulawesi'},
  {kode:'722',nama:'Universitas Negeri Manado',kota:'Kab. Minahasa',prov:'Sulawesi Utara',pulau:'Sulawesi'},
  {kode:'731',nama:'Universitas Tadulako',kota:'Kota Palu',prov:'Sulawesi Tengah',pulau:'Sulawesi'},
  {kode:'741',nama:'Universitas Sulawesi Barat',kota:'Kab. Majene',prov:'Sulawesi Barat',pulau:'Sulawesi'},
  {kode:'751',nama:'Universitas Haluoleo',kota:'Kota Kendari',prov:'Sulawesi Tenggara',pulau:'Sulawesi'},
  {kode:'752',nama:'Universitas Negeri Gorontalo',kota:'Kota Gorontalo',prov:'Gorontalo',pulau:'Sulawesi'},
  {kode:'753',nama:'Universitas Sembilan Belas November Kolaka',kota:'Kab. Kolaka',prov:'Sulawesi Tenggara',pulau:'Sulawesi'},
  {kode:'811',nama:'Universitas Pattimura',kota:'Kota Ambon',prov:'Maluku',pulau:'Maluku & Papua'},
  {kode:'821',nama:'Universitas Khairun',kota:'Kota Ternate',prov:'Maluku Utara',pulau:'Maluku & Papua'},
  {kode:'911',nama:'Universitas Cenderawasih',kota:'Kota Jayapura',prov:'Papua',pulau:'Maluku & Papua'},
  {kode:'912',nama:'Universitas Musamus Merauke',kota:'Kab. Merauke',prov:'Papua Selatan',pulau:'Maluku & Papua'},
  {kode:'913',nama:'ISBI Tanah Papua',kota:'Kab. Jayapura',prov:'Papua',pulau:'Maluku & Papua'},
  {kode:'921',nama:'Universitas Papua',kota:'Kab. Manokwari',prov:'Papua Barat',pulau:'Maluku & Papua'},
];

/* ---- CONFIG ---- */
const BASE_URL  = 'https://sidatagrun-public-1076756628210.asia-southeast2.run.app/ptn_sb.php';
const CORS_PROXY = 'https://corsproxy.io/?';
const PER_PAGE  = 12;

/* ---- STATE ---- */
let filteredData = [...PTN_DATA];
let currentPage  = 1;
let currentTab   = 'akademik';
let prodiCache   = {};
let currentProdiAll = [];
let chartProvInst  = null;
let chartPulauInst = null;

/* ---- AVATAR COLOR MAP ---- */
const PROV_AVATAR = {
  'Aceh': 'avatar-aceh',
  'Sumatera Utara': 'avatar-sumut',
  'Sumatera Barat': 'avatar-sumbar',
  'Riau': 'avatar-riau',
  'Kepulauan Riau': 'avatar-riau',
  'Jambi': 'avatar-jambi',
  'Sumatera Selatan': 'avatar-sumsel',
  'Bengkulu': 'avatar-sumsel',
  'Lampung': 'avatar-lampung',
  'Bangka Belitung': 'avatar-lampung',
  'Banten': 'avatar-banten',
  'DKI Jakarta': 'avatar-jakarta',
  'Jawa Barat': 'avatar-jabar',
  'Jawa Tengah': 'avatar-jateng',
  'D.I. Yogyakarta': 'avatar-diy',
  'Jawa Timur': 'avatar-jatim',
  'Kalimantan Barat': 'avatar-kalbar',
  'Kalimantan Tengah': 'avatar-kalteng',
  'Kalimantan Selatan': 'avatar-kalsel',
  'Kalimantan Timur': 'avatar-kaltim',
  'Kalimantan Utara': 'avatar-kalut',
  'Bali': 'avatar-bali',
  'Nusa Tenggara Barat': 'avatar-ntb',
  'Nusa Tenggara Timur': 'avatar-ntt',
  'Sulawesi Selatan': 'avatar-sulsel',
  'Sulawesi Utara': 'avatar-sulut',
  'Sulawesi Tengah': 'avatar-sulteng',
  'Sulawesi Barat': 'avatar-sulbar',
  'Sulawesi Tenggara': 'avatar-sultra',
  'Gorontalo': 'avatar-gorontalo',
  'Maluku': 'avatar-maluku',
  'Maluku Utara': 'avatar-maluku-ut',
  'Papua': 'avatar-papua',
  'Papua Selatan': 'avatar-papua',
  'Papua Barat': 'avatar-papua',
};

/* ---- HELPERS ---- */
function getInitials(name) {
  const cleaned = name
    .replace(/^(universitas|institut|isbi|upn|isi|politeknik)\s*/i, '')
    .trim();
  const parts = cleaned.split(' ').filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return cleaned.slice(0, 2).toUpperCase();
}

function getAvatarClass(prov) {
  return PROV_AVATAR[prov] || 'avatar-default';
}

function getProvCounts() {
  const counts = {};
  PTN_DATA.forEach(p => { counts[p.prov] = (counts[p.prov] || 0) + 1; });
  return counts;
}

function getPulauCounts() {
  const counts = {};
  PTN_DATA.forEach(p => { counts[p.pulau] = (counts[p.pulau] || 0) + 1; });
  return counts;
}

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  initProvFilter();
  filterList('akademik');
  initStats();

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 30) nav.style.boxShadow = '0 2px 20px rgba(0,0,0,.08)';
    else nav.style.boxShadow = 'none';
  });

  // Enter key for hero search
  document.getElementById('heroSearch').addEventListener('keydown', e => {
    if (e.key === 'Enter') doHeroSearch();
  });
});

function initStats() {
  const provs = new Set(PTN_DATA.map(p => p.prov));
  document.getElementById('statProvCount').textContent = provs.size;
  document.getElementById('heroStatProv').textContent  = provs.size;
}

function initProvFilter() {
  const provs = [...new Set(PTN_DATA.map(p => p.prov))].sort();
  const sel   = document.getElementById('provFilter');
  provs.forEach(p => {
    const o = document.createElement('option');
    o.value = p; o.textContent = p;
    sel.appendChild(o);
  });
}

/* ---- SEARCH & FILTER ---- */
function doHeroSearch() {
  const q = document.getElementById('heroSearch').value.trim();
  if (!q) return;
  document.getElementById('searchAkademik').value = q;
  switchTab('akademik');
  filterList('akademik');
  document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth' });
}

function filterList(tab) {
  const q    = (document.getElementById('searchAkademik').value || '').toLowerCase();
  const prov = document.getElementById('provFilter').value;

  filteredData = PTN_DATA.filter(p => {
    const matchQ = !q || p.nama.toLowerCase().includes(q) ||
                        p.kota.toLowerCase().includes(q) ||
                        p.prov.toLowerCase().includes(q);
    const matchP = !prov || p.prov === prov;
    return matchQ && matchP;
  });

  currentPage = 1;
  renderGrid();
  
  // Search prodi jika query ada
  if (q && q.length > 0) {
    searchProdi(q);
  } else {
    hideProdiResults();
  }
}

/* ---- RENDER GRID ---- */
function renderGrid() {
  const grid   = document.getElementById('ptnGrid');
  const total  = filteredData.length;
  const start  = (currentPage - 1) * PER_PAGE;
  const slice  = filteredData.slice(start, start + PER_PAGE);

  document.getElementById('filterCount').textContent =
    `Menampilkan ${total} PTN`;

  if (!slice.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-search"></i>
        <p>Tidak ditemukan PTN yang cocok.<br>Coba kata kunci yang berbeda.</p>
      </div>`;
    document.getElementById('paginationWrap').innerHTML = '';
    return;
  }

  grid.innerHTML = slice.map(p => {
    const initials = getInitials(p.nama);
    const avatarCls = getAvatarClass(p.prov);
    return `
      <div class="ptn-card" onclick="openProdiModal('${p.kode}', '${escHtml(p.nama)}', '${escHtml(p.kota)}', '${escHtml(p.prov)}')">
        <div class="ptn-card-header">
          <div class="ptn-avatar ${avatarCls}">${initials}</div>
          <div>
            <div class="ptn-name">${p.nama}</div>
            <div class="ptn-location">
              <i class="bi bi-geo-alt" style="font-size:11px;"></i>
              ${p.kota}
            </div>
          </div>
        </div>
        <div class="ptn-card-footer">
          <span class="ptn-prov-badge">${p.prov}</span>
          <span class="ptn-action">Lihat Prodi <i class="bi bi-arrow-right"></i></span>
        </div>
      </div>`;
  }).join('');

  renderPagination(total);
}

function renderPagination(total) {
  const totalPages = Math.ceil(total / PER_PAGE);
  const wrap = document.getElementById('paginationWrap');
  if (totalPages <= 1) { wrap.innerHTML = ''; return; }

  const start = (currentPage - 1) * PER_PAGE + 1;
  const end   = Math.min(currentPage * PER_PAGE, total);

  let btns = '';
  const range = pageRange(currentPage, totalPages);
  range.forEach(p => {
    if (p === '...') {
      btns += `<button class="page-btn" disabled>…</button>`;
    } else {
      btns += `<button class="page-btn${p === currentPage ? ' active' : ''}" onclick="gotoPage(${p})">${p}</button>`;
    }
  });

  wrap.innerHTML = `
    <span class="page-info">${start}–${end} dari ${total} PTN</span>
    <div class="pagination-btns">
      <button class="page-btn" onclick="gotoPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
        <i class="bi bi-chevron-left"></i>
      </button>
      ${btns}
      <button class="page-btn" onclick="gotoPage(${currentPage + 1})" ${currentPage >= totalPages ? 'disabled' : ''}>
        <i class="bi bi-chevron-right"></i>
      </button>
    </div>`;
}

function pageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
  if (current >= total - 3) return [1, '...', total-4, total-3, total-2, total-1, total];
  return [1, '...', current-1, current, current+1, '...', total];
}

function gotoPage(p) {
  currentPage = p;
  renderGrid();
  document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---- PRODI SEARCH ---- */
async function searchProdi(query) {
  const prodiResultsSection = document.getElementById('prodiResultsSection');
  const resultsBody = document.getElementById('prodiResultsBody');
  
  // Reset hasil
  resultsBody.innerHTML = `
    <tr>
      <td colspan="4" style="text-align: center; padding: 20px;">
        <div class="spinner-border spinner-border-sm text-primary" role="status" style="margin-right: 8px;"></div>
        <span class="text-muted">Mencari program studi...</span>
      </td>
    </tr>`;
  prodiResultsSection.classList.remove('d-none');
  
  let allProdiMatches = [];
  
  // Fetch prodi untuk setiap PTN di filteredData
  for (const ptn of filteredData) {
    const prodiList = await getProdiMatches(ptn.kode, ptn.nama, query);
    allProdiMatches = allProdiMatches.concat(prodiList);
  }
  
  // Render results
  if (allProdiMatches.length === 0) {
    resultsBody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align: center; padding: 20px; color: var(--text-light);">
          Tidak ada program studi yang cocok dengan pencarian Anda.
        </td>
      </tr>`;
  } else {
    resultsBody.innerHTML = allProdiMatches.map(p => `
      <tr>
        <td>${escHtml(p.nama)}</td>
        <td>${p.jenisPill}</td>
        <td>${escHtml(p.ptnNama)}</td>
        <td>
          <span class="kuota-chip">${p.kuota}</span>
        </td>
      </tr>
    `).join('');
  }
}

async function getProdiMatches(ptnKode, ptnNama, query) {
  try {
    let prodiData = prodiCache[ptnKode];
    
    // Jika belum di-cache, fetch terlebih dahulu
    if (prodiData === undefined) {
      const url = `${CORS_PROXY}${encodeURIComponent(BASE_URL + '?ptn=' + ptnKode)}`;
      const resp = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const html = await resp.text();
      prodiData = parseProdi(html);
      prodiCache[ptnKode] = prodiData;
    }
    
    if (!prodiData) return [];
    
    // Filter prodi berdasarkan query
    const matches = prodiData.filter(p => 
      p.nama.toLowerCase().includes(query.toLowerCase())
    );
    
    // Tambahkan nama PTN ke setiap match
    return matches.map(p => ({
      nama: p.nama,
      jenis: p.jenis,
      jenisPill: getJenisPill(p.jenis),
      kuota: p.kuota,
      ptnNama: ptnNama
    }));
  } catch (err) {
    console.warn(`Failed to fetch prodi for ${ptnKode}:`, err);
    return [];
  }
}

function hideProdiResults() {
  document.getElementById('prodiResultsSection').classList.add('d-none');
}

/* ---- TAB SWITCH ---- */
function switchTab(tab) {
  currentTab = tab;
  const panels = ['akademik', 'vokasi', 'kin', 'stats'];
  panels.forEach(t => {
    document.getElementById(`panel-${t}`).classList.toggle('d-none', t !== tab);
    document.getElementById(`tab-${t}`)?.classList.toggle('active', t === tab);
  });
  if (tab === 'stats') renderStats();
}

/* ---- PRODI MODAL ---- */
function openProdiModal(kode, nama, kota, prov) {
  document.getElementById('modalTitle').textContent   = nama;
  document.getElementById('modalSubtitle').textContent = `${kota} · ${prov}`;
  document.getElementById('modalSourceLink').href      = `${BASE_URL}?ptn=${kode}`;
  document.getElementById('modalSearch').value         = '';
  document.getElementById('modalFooterInfo').textContent = '';

  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <div class="text-center py-5">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="text-muted mt-3 mb-0">Mengambil data program studi...</p>
    </div>`;

  const modal = new bootstrap.Modal(document.getElementById('prodiModal'));
  modal.show();

  if (prodiCache[kode] !== undefined) {
    renderProdiTable(kode, prodiCache[kode]);
  } else {
    fetchProdi(kode);
  }
}

async function fetchProdi(kode) {
  try {
    const url  = `${CORS_PROXY}${encodeURIComponent(BASE_URL + '?ptn=' + kode)}`;
    const resp = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const html = await resp.text();
    const prodi = parseProdi(html);
    prodiCache[kode] = prodi;
    renderProdiTable(kode, prodi);
  } catch (err) {
    console.warn('Fetch prodi error:', err);
    prodiCache[kode] = null;
    renderProdiTable(kode, null);
  }
}

function parseProdi(html) {
  const parser = new DOMParser();
  const doc    = parser.parseFromString(html, 'text/html');
  const rows   = Array.from(doc.querySelectorAll('table tr'));
  const prodi  = [];

  rows.forEach(tr => {
    const cells = Array.from(tr.querySelectorAll('td'));
    if (cells.length >= 5) {
      const nama  = cells[1]?.textContent?.trim();
      const jenis = cells[2]?.textContent?.trim();
      const kuota = cells[3]?.textContent?.trim();
      const geo   = cells[4]?.textContent?.trim();
      if (nama && nama.length > 3 && kuota && /\d/.test(kuota)) {
        prodi.push({ nama, jenis: jenis || '-', kuota, geo: geo || '-' });
      }
    }
  });

  // Fallback: try 4-col table
  if (!prodi.length) {
    rows.forEach(tr => {
      const cells = Array.from(tr.querySelectorAll('td'));
      if (cells.length >= 4) {
        const nama  = cells[1]?.textContent?.trim();
        const jenis = cells[2]?.textContent?.trim();
        const kuota = cells[3]?.textContent?.trim();
        if (nama && nama.length > 3 && kuota && /\d/.test(kuota)) {
          prodi.push({ nama, jenis: jenis || '-', kuota, geo: '-' });
        }
      }
    });
  }

  return prodi.length ? prodi : null;
}

function getJenisPill(jenis) {
  if (!jenis || jenis === '-') return `<span class="jenis-pill jenis-other">-</span>`;
  const j = jenis.toUpperCase();
  if (j.includes('S-1') || j.includes('S1') || j === 'SARJANA')
    return `<span class="jenis-pill jenis-s1">S-1</span>`;
  if (j.includes('S-2') || j.includes('S2') || j.includes('MAGISTER'))
    return `<span class="jenis-pill jenis-s2">S-2</span>`;
  if (j.includes('S-3') || j.includes('S3') || j.includes('DOKTOR'))
    return `<span class="jenis-pill jenis-s3">S-3</span>`;
  if (j.includes('D-4') || j.includes('D4'))
    return `<span class="jenis-pill jenis-d4">D-4</span>`;
  if (j.includes('D-3') || j.includes('D3'))
    return `<span class="jenis-pill jenis-d3">D-3</span>`;
  if (j.includes('PROFESI'))
    return `<span class="jenis-pill jenis-profesi">Profesi</span>`;
  return `<span class="jenis-pill jenis-other">${jenis}</span>`;
}

function renderProdiTable(kode, data) {
  const content = document.getElementById('modalContent');
  const footerInfo = document.getElementById('modalFooterInfo');

  if (!data) {
    content.innerHTML = `
      <div class="modal-error">
        <i class="bi bi-wifi-off"></i>
        <p class="text-muted mb-3">Data program studi tidak dapat dimuat otomatis.<br>Kemungkinan karena pembatasan CORS dari server.</p>
        <a href="${BASE_URL}?ptn=${kode}" target="_blank" class="btn btn-primary btn-sm">
          <i class="bi bi-box-arrow-up-right me-2"></i>Lihat Langsung di Sumber Resmi
        </a>
      </div>`;
    footerInfo.textContent = '';
    return;
  }

  currentProdiAll = data;
  footerInfo.textContent = `${data.length} program studi ditemukan`;

  content.innerHTML = buildProdiTableHTML(data);
}

function buildProdiTableHTML(data) {
  if (!data.length) {
    return `<div class="text-center py-4 text-muted">
      <i class="bi bi-inbox fs-3 d-block mb-2"></i>Tidak ada prodi yang cocok.
    </div>`;
  }
  return `
    <div class="table-responsive">
      <table class="prodi-table">
        <thead>
          <tr>
            <th style="width:36px">#</th>
            <th>Nama Program Studi</th>
            <th style="width:90px">Jenjang</th>
            <th style="width:80px; text-align:right">Kuota</th>
          </tr>
        </thead>
        <tbody>
          ${data.map((p, i) => `
            <tr>
              <td style="color:var(--text-light); font-size:12px">${i + 1}</td>
              <td>${escHtml(p.nama)}</td>
              <td>${getJenisPill(p.jenis)}</td>
              <td style="text-align:right"><span class="kuota-chip">${escHtml(p.kuota)}</span></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function filterProdi() {
  const q = document.getElementById('modalSearch').value.toLowerCase();
  const filtered = q
    ? currentProdiAll.filter(p => p.nama.toLowerCase().includes(q) || p.jenis.toLowerCase().includes(q))
    : currentProdiAll;

  document.getElementById('modalFooterInfo').textContent =
    `${filtered.length} dari ${currentProdiAll.length} program studi`;
  document.getElementById('modalContent').innerHTML = buildProdiTableHTML(filtered);
}

/* ---- STATS TAB ---- */
function renderStats() {
  renderChartProv();
  renderChartPulau();
  renderProvDistribution();
}

function renderChartProv() {
  const counts = getProvCounts();
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 15);
  const labels = sorted.map(([p]) => p.replace('D.I. ', '').replace('Kepulauan ', 'Kep. '));
  const vals   = sorted.map(([, c]) => c);

  const ctx = document.getElementById('chartProv');
  if (chartProvInst) { chartProvInst.destroy(); }

  chartProvInst = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Jumlah PTN',
        data: vals,
        backgroundColor: '#2563eb',
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: { font: { size: 11, family: "'Plus Jakarta Sans', sans-serif" }, autoSkip: false, maxRotation: 40 },
          grid: { display: false }
        },
        y: {
          ticks: { font: { size: 11 }, stepSize: 1 },
          grid: { color: 'rgba(0,0,0,.05)' },
          beginAtZero: true
        }
      }
    }
  });
}

function renderChartPulau() {
  const counts = getPulauCounts();
  const labels = Object.keys(counts);
  const vals   = Object.values(counts);
  const colors = ['#2563eb','#7c3aed','#059669','#f59e0b','#dc2626','#0891b2'];

  const ctx = document.getElementById('chartPulau');
  if (chartPulauInst) { chartPulauInst.destroy(); }

  chartPulauInst = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: vals,
        backgroundColor: colors,
        borderWidth: 3,
        borderColor: '#fff',
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: { size: 12, family: "'Plus Jakarta Sans', sans-serif" },
            padding: 14, usePointStyle: true, pointStyle: 'circle',
          }
        }
      }
    }
  });
}

function renderProvDistribution() {
  const counts = getProvCounts();
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max    = sorted[0][1];

  const wrap = document.getElementById('provDistribution');
  wrap.innerHTML = sorted.map(([prov, cnt]) => `
    <div class="prov-dist-item">
      <div style="flex:1; min-width:0;">
        <div class="prov-dist-name" title="${prov}">${prov}</div>
        <div class="prov-dist-bar-bg">
          <div class="prov-dist-bar" style="width:${Math.round(cnt / max * 100)}%"></div>
        </div>
      </div>
      <div class="prov-dist-count">${cnt}</div>
    </div>`).join('');
}

/* ---- UTILS ---- */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
