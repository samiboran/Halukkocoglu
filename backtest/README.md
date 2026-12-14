# SHORT-only stop mesafesi backtest'i

Rapor: [rapor.md](rapor.md). Yeniden üretmek için (Python 3, pandas, numpy, scipy, matplotlib):

```
python3 download_data.py   # data.binance.vision → data/ (2026-11 sonuna kadar sabit anlık görüntü; varsa atlar)
python3 audit.py           # nedensellik denetimi (kesme testi), 0 uyumsuzluk beklenir
python3 run.py             # tüm sinyaller + varyantlar + rastgele kontrol → results/
python3 report.py          # rapor.md, PNG'ler, işlem CSV'leri
FIB_LABELS=etiketler.json python3 report.py   # Benziyor/Benzemiyor bölümü
```

5m/15m veri ve büyük sonuç dosyaları (~600 MB) git'e konmadı. `download_data.py` + `run.py` ile birebir yeniden üretilir;
girdi dosyalarının sha256'sı `data/MANIFEST.csv`'de.
