/* ============================================================
   init.js
   - Mengisi dropdown desa/kelurahan otomatis dari window.KODE_DESA
   - Menyediakan window.applyVillage()
   - Memasang listener tombol Unggah TXT / Foto
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. applyVillage() ---------- */
  window.applyVillage = function (village) {
    const k = window.KODE_DESA && window.KODE_DESA[village];
    if (!k) return;

    const elB = document.getElementById('attachment-code');
    if (elB) elB.textContent = k.B;

    document.querySelectorAll('.budget-attachment-code').forEach(function (el) {
      el.textContent = k.A;
    });

    document.querySelectorAll('.signature-village').forEach(function (el) {
      el.textContent = village;
    });
  };

  /* ---------- 2. Isi dropdown desa ---------- */
  function populateVillageDropdown() {
    const sel = document.getElementById('report-village');
    if (!sel) return;

    // Jika dropdown sudah terisi (dari server-render), cukup pasang listener
    if (sel.querySelector('option[value]:not([value=""])')) {
      if (!sel.dataset.listenerAttached) {
        sel.addEventListener('change', function (e) {
          window.applyVillage(e.target.value);
        });
        sel.dataset.listenerAttached = '1';
      }
      return;
    }

    // Isi dari window.KODE_DESA
    sel.innerHTML = '';
    const ph = document.createElement('option');
    ph.value = '';
    ph.disabled = true;
    ph.selected = true;
    ph.textContent = '-Pilih desa/kelurahan-';
    sel.appendChild(ph);

    Object.keys(window.KODE_DESA || {}).forEach(function (village) {
      const opt = document.createElement('option');
      opt.value = village;
      opt.textContent = village;
      sel.appendChild(opt);
    });

    sel.addEventListener('change', function (e) {
      window.applyVillage(e.target.value);
    });
    sel.dataset.listenerAttached = '1';
  }

  window.addEventListener('load', populateVillageDropdown);

  /* ---------- 3. Tombol unggah (dari inline script di <body>) ---------- */
  function triggerAttachmentUpload(type) {
    const selector = document.getElementById('report-type');
    if (!selector) return;
    selector.value = type;
    selector.dispatchEvent(new Event('change', { bubbles: true }));
  }

  document.addEventListener('DOMContentLoaded', function () {
    const btnBudget = document.getElementById('upload-budget-button');
    const btnPhotos = document.getElementById('upload-photos-button');

    if (btnBudget) {
      btnBudget.addEventListener('click', function () {
        triggerAttachmentUpload('budget');
      });
    }
    if (btnPhotos) {
      btnPhotos.addEventListener('click', function () {
        triggerAttachmentUpload('photos');
      });
    }
  });
})();