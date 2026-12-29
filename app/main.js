// DataNusa router and controls. Hash routes only; every control on the site
// is wired here, and window.__shotReady tells a screenshot script when the
// page has finished rendering.
//
//   #/            home        #/sosial     social indicators
//   #/ekonomi    economy     #/provinsi   province explorer
//   #/penduduk   population  #/sumber     sources & method

import {
  homeView, ekonomiView, pendudukView, sosialView, provinsiView, sumberView,
  missingView, pdbChartHtml, provinceState, provinceRowsHtml,
  provinceDetailHtml, compareHtml,
} from './views.js';

const app = document.getElementById('app');

const ROUTES = {
  '': homeView,
  ekonomi: ekonomiView,
  penduduk: pendudukView,
  sosial: sosialView,
  provinsi: provinsiView,
  sumber: sumberView,
};

function setActiveNav(route) {
  document.querySelectorAll('nav.main a').forEach((a) => {
    a.classList.toggle('on', a.getAttribute('href') === `#/${route}`);
  });
}

function wireEkonomi() {
  document.querySelectorAll('[data-pdb-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pdb-mode]').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
      const box = document.getElementById('pdb-chart');
      if (box) box.innerHTML = pdbChartHtml(btn.getAttribute('data-pdb-mode'));
    });
  });
}

function wireProvinsi() {
  const search = document.getElementById('prov-search');
  const rows = document.getElementById('prov-rows');
  const detail = document.getElementById('prov-detail');
  const cmpA = document.getElementById('cmp-a');
  const cmpB = document.getElementById('cmp-b');
  const cmpOut = document.getElementById('cmp-out');

  const refreshRows = () => {
    if (rows) rows.innerHTML = provinceRowsHtml();
    if (detail) detail.innerHTML = provinceDetailHtml(provinceState.selected);
  };

  if (search) {
    search.addEventListener('input', () => {
      provinceState.query = search.value;
      refreshRows();
    });
  }
  document.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.getAttribute('data-sort');
      if (provinceState.sortKey === key) provinceState.dir *= -1;
      else {
        provinceState.sortKey = key;
        provinceState.dir = key === 'name' ? 1 : -1;
      }
      refreshRows();
    });
  });
  if (rows) {
    rows.addEventListener('click', (event) => {
      const tr = event.target.closest('tr[data-province]');
      if (!tr) return;
      provinceState.selected = tr.getAttribute('data-province');
      refreshRows();
    });
  }
  const refreshCompare = () => {
    if (cmpOut && cmpA && cmpB) cmpOut.innerHTML = compareHtml(cmpA.value, cmpB.value);
  };
  if (cmpA && cmpB) {
    cmpA.value = 'DKI Jakarta';
    cmpB.value = 'Papua Pegunungan';
    cmpA.addEventListener('change', refreshCompare);
    cmpB.addEventListener('change', refreshCompare);
    refreshCompare();
  }
}

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([^/?]+)/) || [null, ''])[1];
  const view = ROUTES[route] || missingView;
  document.title = `${route ? route[0].toUpperCase() + route.slice(1) : 'Beranda'} | DataNusa — Statistik Indonesia`;
  app.innerHTML = view();
  setActiveNav(route);
  if (route === 'ekonomi') wireEkonomi();
  if (route === 'provinsi') wireProvinsi();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
