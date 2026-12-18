# App Topònims de Sapeira

Mapa dels topònims i les finques del terme de Sapeira, amb GPS. Funciona al mòbil com una app.

## Fitxers

- `index.html`: l'app (mapa, GPS, cases, Cadastre). Normalment no l'has de tocar.
- `toponims.geojson`: els topònims, les cases situades, les notes i les referències cadastrals. **És el fitxer que actualitzaràs.**
- `manifest.webmanifest`, `sw.js` i les icones: fan que es pugui instal·lar com a app i que s'obri sense cobertura.

## Publicar-la a GitHub (només la primera vegada)

1. A github.com, crea un repositori nou i **públic** (per exemple, `sapeira`).
2. Fes «Add file → Upload files», arrossega-hi tots els fitxers d'aquesta carpeta i fes «Commit changes».
3. Ves a «Settings → Pages». A «Branch», tria `main` i la carpeta `/ (root)`, i desa.
4. Al cap d'un o dos minuts, l'app és a `https://EL-TEU-USUARI.github.io/sapeira/`. Aquest és l'enllaç que has de compartir.

## Instal·lar-la al mòbil

- **Android (Chrome):** obre l'enllaç i, al menú ⋮, tria «Instal·la l'aplicació» o «Afegeix a la pantalla d'inici».
- **iPhone (Safari):** obre l'enllaç, toca el botó de compartir i tria «Afegeix a la pantalla d'inici».
- La primera vegada que toquis el punt de mira, accepta el permís d'ubicació.

## Afegir topònims o finques noves

1. A l'ordinador, obre el teu mapa d'edició («Mapa de toponims de Sapeira amb GPS.html» o el que fas servir) i clica «Punts bloquejats» per poder editar.
2. Afegeix i situa els topònims nous, i corregeix la referència cadastral si cal (a la finestra del punt, «Edita la referència»).
3. A la pestanya «Dades», clica «Descarrega GeoJSON».
4. Canvia el nom del fitxer descarregat a `toponims.geojson`.
5. A GitHub, entra al repositori, fes «Add file → Upload files», arrossega-hi el fitxer i fes «Commit changes». Substitueix l'antic.
6. Al cap d'un o dos minuts, qui obri l'app amb connexió ja veurà les dades noves.

Les posicions que es moguin des del mòbil no es desen enlloc: l'app pública no permet editar.

## Sense cobertura

L'app s'obre igual, amb els topònims i el GPS. El fons del mapa només es veu a les zones que ja s'hagin mirat abans amb connexió. Les dades del Cadastre només es poden consultar amb connexió.

## Si canvies `index.html` o `sw.js`

Al principi de `sw.js`, canvia `sapeira-v1` per `sapeira-v2` (i així successivament). Així els mòbils agafen la versió nova.
