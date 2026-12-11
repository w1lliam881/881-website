# Testprodukter

Det här är 8 testplagg som visar hur temat ser ut med riktiga produkter. Bilderna är dina egna. Titlar, märke ("Märke"), storlek, passform, skick och pris är påhittade. Alla plagg har taggen `test` och SKU som börjar på `TEST-`.

Två plagg (`d` och `c`) har lager 0. De visar hur sålda plagg ser ut.

## Så lägger du in dem

Gör det här efter att pull requesten är mergad, eftersom Shopify hämtar bilderna från `main`.

1. **Skapa metafälten.** Gå till Inställningar → Anpassade data → Produkter. Skapa fyra fält av typen "Text på en rad":
   - `custom.storlek`
   - `custom.passform`
   - `custom.skick`
   - `custom.skick_text`
2. **Importera filen.** Gå till Produkter → Importera och välj `produkter.csv`. Shopify hämtar bilderna själv.
3. **Kontrollera kollektionerna.**
   - Plaggen med lager 1 ska synas i shoppen.
   - Plaggen med lager 0 ska hamna i `previous-finds`.

## Så tar du bort dem före lanseringen

Gå till Produkter, filtrera på taggen `test`, markera alla och välj Ta bort.
