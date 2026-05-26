FOLDER NA ZDJĘCIA PRODUKTÓW (lokalne, bez internetu)
======================================================

Aplikacja używa TYLKO plików z tego folderu. Nie ma już żadnych zdjęć
pobieranych z internetu. Każdy plik wymieniony w src/data/products.js
musi tu fizycznie istnieć — inaczej w przeglądarce zobaczysz „złamane
zdjęcie" (HTTP 404).


LISTA WSZYSTKICH PLIKÓW DO WRZUCENIA
====================================

20 produktów × 1-3 zdjęcia + 3 zdjęcia editorial. Razem ~33 pliki maks.
Pliki oznaczone jako (opcjonalne) — galeria działa też tylko z głównym
zdjęciem; jeśli ich nie wrzucisz, te slotzy będą pokazywać błąd 404
— wtedy najlepiej usuń te linie z products.js.

PRODUKTY (główne + galeria):

   plaszcz-atelier-no-01.jpg
   plaszcz-atelier-no-01-2.jpg          (opcjonalne, drugie zdjęcie galerii)
   plaszcz-atelier-no-01-3.jpg          (opcjonalne, trzecie zdjęcie galerii)

   sculpted-wool-overcoat.jpg
   sculpted-wool-overcoat-2.jpg         (opcjonalne)

   architectural-wool-coat.jpg
   architectural-wool-coat-2.jpg        (opcjonalne)

   koszula-jedwabna.jpg
   koszula-jedwabna-2.jpg               (opcjonalne)

   koszula-strukturalna.jpg

   silk-drape-dress.jpg
   silk-drape-dress-2.jpg               (opcjonalne)

   pleated-silk-trousers.jpg

   wide-leg-trouser.jpg

   architectural-blazer.jpg
   architectural-blazer-2.jpg           (opcjonalne)

   structured-wool-blazer.jpg

   botki-skorzane-noir.jpg
   botki-skorzane-noir-2.jpg            (opcjonalne)

   sculptural-leather-loafers.jpg

   edition-heel.jpg

   naszyjnik-aurelian.jpg

   limited-archive-silk-scarf.jpg

   cashmere-blend-coat.jpg

   belted-atelier-wrap.jpg

   oversized-cashmere-blend.jpg

   trench-trifold-coat.jpg

   herringbone-overcoat.jpg


HERO I EDYTORIALE (większe zdjęcia tła):

   _hero.jpg          — hero na stronie głównej (ok. 1920x1080)
   _featured.jpg      — kafelek "Featured collection" na stronie głównej (ok. 1200x750)
   _editorial.jpg     — lewa kolumna ekranu logowania (ok. 1200x1500, ideal pionowe)


WYMAGANIA TECHNICZNE
====================

NAZEWNICTWO PLIKÓW:
   - Bez polskich znaków (ą, ć, ę, ł, ń, ó, ś, ź, ż) — TYLKO ASCII
   - Bez spacji (zamiast tego myślniki)
   - Małe litery
   - Rozszerzenie: .jpg (preferowane, najmniejszy rozmiar)
     Działa też .png, .webp, .avif — ale wtedy MUSISZ podmienić
     rozszerzenie też w pliku src/data/products.js

ROZMIARY ZDJĘĆ PRODUKTÓW:
   - Idealne proporcje 4:5 (pionowe), np. 800x1000 px lub 1200x1500 px
   - Maks. 500 KB na zdjęcie (zoptymalizuj jpg-i, jakość 80%)
   - Karta produktu pokazuje siatkę 1-3 zdjęć w galerii

ROZMIARY ZDJĘĆ HERO/EDYTORIALI:
   - _hero.jpg:      ~1920x1080 (poziome 16:9, "kinowe")
   - _featured.jpg:  ~1200x750  (poziome 16:10)
   - _editorial.jpg: ~1200x1500 (pionowe 4:5)


JAK SPRAWDZIĆ CZY PLIK JEST W DOBRYM MIEJSCU
=============================================

1. Wrzuć plik np. plaszcz-atelier-no-01.jpg do tego folderu
2. Otwórz w przeglądarce: http://localhost:5173/produkty/plaszcz-atelier-no-01.jpg
3. Jeśli pokazuje się zdjęcie — wszystko OK
4. Jeśli „404 Not Found" — sprawdź nazwę pliku (literówka, polskie znaki, wielkie litery)


CO JEŚLI NIE MAM ZDJĘCIA DLA KAŻDEGO PRODUKTU?
================================================

Otwórz src/data/products.js i USUŃ linię z brakującym zdjęciem.
Np. zamiast:

    images: [
      '/produkty/plaszcz-atelier-no-01.jpg',
      '/produkty/plaszcz-atelier-no-01-2.jpg',
      '/produkty/plaszcz-atelier-no-01-3.jpg',
    ],

zostaw tylko te, które masz:

    images: [
      '/produkty/plaszcz-atelier-no-01.jpg',
    ],


CHCESZ UŻYĆ INNEJ NAZWY PLIKU?
================================

OK, np. masz „IMG_2034.jpg" i nie chcesz tego renamować.
Otwórz src/data/products.js, znajdź interesujący produkt i podmień
tylko ścieżkę:

    images: [
      '/produkty/IMG_2034.jpg',
    ],

Pamiętaj o cudzysłowach i ukośniku na początku ścieżki.
