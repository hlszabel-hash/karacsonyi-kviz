# Kvíz

Kvízek, amiket mindenki a telefonjáról játszik. A weboldal a GitHub Pagesen fut, a szobákat és a pontokat egy Supabase-függvény kezeli.

- `index.html`: az egyetlen oldal; alapból csatlakozás a játékhoz (`jatekos.js`), a „Kvízt indítok” után (`?inditas`) kvízek, kvízkészítő és kivetítő (`gazda.js`)
- `feladat-*.js`: a feladatok képernyői
- `avatar.js`: az avatarok és kiegészítők

A megoldások és a pontozás szándékosan nincsenek itt, csak a szerveren.

Külső részek: Leaflet, qrcode-generator, Bricolage Grotesque betűtípus, OpenStreetMap térkép, Google Utcakép.
