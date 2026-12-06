# Pemetaan Genangan Banjir & Profil Curah Hujan Ekstrem di Bandung Selatan (2026)

Analisis kebencanaan hidrometeorologi di cekungan Bandung Selatan (Dayeuhkolot – Baleendah – Bojongsoang) dengan menggabungkan **data presipitasi per jam berbasis satelit (GSMaP JAXA)** dan **citra radar penembus awan (Sentinel-1 SAR)**.

## 📊 Ringkasan Temuan Utama

| Parameter Analisis | Sumber Data | Hasil Pengukuran |
| :--- | :--- | :---: |
| **Total Akumulasi Hujan (25–26 Nov 2026)** | JAXA GSMaP v8 (`hourlyPrecipRateGC`) | **19.50 mm** |
| **Intensitas Hujan Maksimum** | JAXA GSMaP v8 | **2.58 mm/jam** (25 Nov, 17:00 WIB) |
| **Luas Badan Air Permanen (Sebelum)** | Sentinel-1 GRD (`VV < -16 dB`) | **80.54 Hektar** |
| **Estimasi Luas Genangan Banjir Baru (3 Des 2026)** | Sentinel-1 GRD (`VV < -16 dB`) | **199.49 Hektar** |

### 💡 Analisis Hidrometeorologi
1. **Pola Konvektif Diurnal:** Grafik GSMaP menunjukkan dua gelombang hujan sore hari berturut-turut (25 dan 26 November pukul 12:00–21:00 WIB). Nilai 19,50 mm mencerminkan rata-rata spasial pada grid resolusi $0.1^\circ \times 0.1^\circ$ (~11 km), sementara genangan luas di titik hilir turut dipicu oleh akumulasi limpasan air kiriman dari wilayah hulu DAS Citarum.
2. **Deteksi Genangan Berbasis Radar:** Penggunaan gelombang mikro C-band Sentinel-1 berhasil menembus tutupan awan pasca-badai dan memetakan **199,49 Ha** area genangan baru di luar badan air permanen (kolam retensi dan sungai).

## 📈 Profil Curah Hujan Per Jam (GSMaP v8)
![Grafik Curah Hujan GSMaP](results/Grafik_Hujan_GSMaP_Dayeuhkolot.png)

## 🗺️ Peta Sebaran Genangan Banjir (Sentinel-1 SAR)
![Peta Genangan Banjir Sentinel-1](results/Peta_Genangan_Banjir_Sentinel1_Bandung.png)

## 🛠️ Tech Stack & Metodologi
- **Google Earth Engine (GEE):** Ekstraksi deret waktu `JAXA/GPM_L3/GSMaP/v8/operational` dan komposit orbit *Ascending* `COPERNICUS/S1_GRD` (polarisasi VV, resolusi 10m, proyeksi `EPSG:32748`).
- **Python (`Pandas`, `Rasterio`, `SciPy`, `Matplotlib`):** Konversi zona waktu UTC ke WIB, *speckle filtering* menggunakan *median filter* $3 \times 3$, dan klasifikasi ambang batas (*water thresholding*) pada `-16.0 dB`.
