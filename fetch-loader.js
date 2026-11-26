/* ============================================================
   fetch-loader.js
   Utility universal untuk fetch file online:
   - .txt   → string
   - .json  → object/array
   - .jpg/.jpeg/.png/.bmp/.gif/.webp → Blob / DataURL / <img>
   ============================================================ */
window.FetchLoader = (function () {
  'use strict';

  async function _check(res, url) {
    if (!res.ok) throw new Error(`HTTP ${res.status} — ${url}`);
    return res;
  }

  /** Baca file TXT → string */
  async function fetchText(url, opts) {
    const res = await fetch(url, opts);
    await _check(res, url);
    return res.text();
  }

  /** Baca file JSON → object/array */
  async function fetchJSON(url, opts) {
    const res = await fetch(url, opts);
    await _check(res, url);
    return res.json();
  }

  /** Baca gambar → Blob (binary) */
  async function fetchImageBlob(url, opts) {
    const res = await fetch(url, opts);
    await _check(res, url);
    return res.blob();
  }

  /** Baca gambar → DataURL (base64 string) */
  async function fetchImageAsDataURL(url, opts) {
    const blob = await fetchImageBlob(url, opts);
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  }

  /**
   * Pasang gambar ke <img> dengan aman (auto cleanup object URL).
   * @returns {Promise<boolean>} true jika berhasil
   */
  async function loadImageTo(imgElement, url, opts) {
    try {
      const blob = await fetchImageBlob(url, opts);
      const objURL = URL.createObjectURL(blob);
      imgElement.onload = () => URL.revokeObjectURL(objURL);
      imgElement.onerror = () => URL.revokeObjectURL(objURL);
      imgElement.src = objURL;
      imgElement.hidden = false;
      return true;
    } catch (err) {
      console.warn('[FetchLoader] Gagal memuat gambar:', url, err);
      imgElement.hidden = true;
      return false;
    }
  }

  return {
    fetchText,
    fetchJSON,
    fetchImageBlob,
    fetchImageAsDataURL,
    loadImageTo
  };
})();