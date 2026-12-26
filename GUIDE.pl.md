# Osiem pytań do sprawdzenia

[Profil](README.pl.md) · [English](GUIDE.md) · **[Otwórz interaktywny pokaz](https://app.aidamian.uk/portfolio/#pl/skis)**

Spróbuj przewidzieć wynik, a potem zmień jedno ustawienie. Wszystkie przykłady działają w przeglądarce bez konta. [Dane i testy](checks/README.md) opisują po angielsku, które wyniki są zapisane, a które przeglądarka oblicza na bieżąco.

**Aby powtórzyć wynik z kodu**, otwórz odnośnik do wskazanej wersji projektu i pobierz ZIP z menu **Code**. Polecenia wykonuj w katalogu głównym rozpakowanego projektu. Do uruchomienia przykładów .NET użyj SDK .NET 11. Tokenizer wymaga też Rusta i kompilatora C/C++. Pełny katalog korzysta z osobnej pustej bazy PostgreSQL. Te próby nie wymagają płatnych wywołań modelu.

## 1. Czy trzy pary nart wystarczą pięciu osobom?

**[Przesuń zwrot](https://app.aidamian.uk/portfolio/#pl/skis)** · [RentSpot](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/CASE_STUDY.md) · [Plik do pracy offline](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/availability.html)

Dwie osoby zwracają narty w południe, dwie następne je odbierają. Joanna chce jeździć od 09:00 do 16:00. Co się zmieni, gdy jedna osoba odda narty o 12:15?

<details>
<summary>Sprawdź zajętość</summary>

**Joanna może zacząć o 12:15.** Gdy obie pary wracają w południe, jedna para pozostaje wolna przez cały dzień. Spóźnienie zajmuje ostatnią parę od 12:00 do 12:15. Przesuń odbiór Joanny na pierwszy wolny termin i zostaw zwrot o 16:00.

[Dodaj drugi konflikt z blokadą koszyka](https://app.aidamian.uk/portfolio/#pl/skis?drop=13&hold=1) · [Sprawdź 850 wariantów](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs)

</details>

## 2. Którą bramą wejść po 22?

**[Sprawdź limit 256 B](https://app.aidamian.uk/portfolio/#pl/reader?size=0)** · [WPFLLM](https://github.com/DamianTarnowski/WPFLLM/tree/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207) · [Polski opis](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/README.pl.md) · [Plik obserwatorium](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/docs/observatory.html)

Co zmieni się dla zapytania `wejscie`, gdy zwiększysz limit z **256** do **320 bajtów**?

<details>
<summary>Sprawdź cytat</summary>

Przy 256 bajtach nie mieści się żaden pasujący wiersz. Przy 320 pojawia się instrukcja wejścia **wschodnią bramą**. Słowo „wejście” zachowuje polską pisownię. Przy 420 bajtach mieści się też wskazówka, żeby dwa razy zadzwonić.

![Czytnik pokazuje fragment instrukcji i zaznacza go w oryginalnym tekście.](https://raw.githubusercontent.com/DamianTarnowski/WPFLLM/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/docs/assets/observatory-pl.png)

Pokaz odtwarza dziesięć wyników z dwóch bibliotek SQLite. Wybierz **Jak to działa**, żeby porównać cytat z zapisanym źródłem. Aby pracować offline, pobierz plik obserwatorium przez **Download raw file**, otwórz go i wybierz **PL**.

Opcjonalnie pobierz kod i zainstaluj SDK .NET 11. W katalogu `tools/Passages` możesz wtedy powtórzyć wyszukiwanie poleceniem `dotnet run -- pl 320 wejscie`.

[Czytnik i polecenia do terminala](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/README.pl.md#sprawdź-cytat-w-przeglądarce)

</details>

## 3. Czy dwa drugie miejsca wystarczą do wygranej?

**[Zmień pozycję](https://app.aidamian.uk/portfolio/#pl/ranking)** · [LLM Memory](https://github.com/DamianTarnowski/llm-memory/tree/d62a0e9c7637cb15343e9245ca74f95006b683ad) · [Polski opis](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/README.pl.md)

Szukasz miejsca odbioru nart. W dwóch zestawieniach notatka o stanowisku odbioru jest druga. W jednym zestawieniu wygrywa regulamin, w drugim mapa tras. Żadna z tych dwóch notatek nie występuje na drugiej liście. Którą notatkę dostaniesz po połączeniu wyników przy równych wagach?

<details>
<summary>Połącz wyniki</summary>

Wygrywa **stanowisko odbioru**. Każde zestawienie dodaje notatce `1 / (60 + pozycja)` punktu. Dwa drugie miejsca dają łącznie `2 / 62`. Regulamin i mapa mają po `1 / 61` punktu.

![Stanowisko odbioru ma dwa składniki po około 0,01613 punktu, pozostałe notatki po jednym składniku około 0,01639.](https://raw.githubusercontent.com/DamianTarnowski/llm-memory/d62a0e9c7637cb15343e9245ca74f95006b683ad/docs/images/ranking-lab.png)

W katalogu głównym projektu wykonaj `cd src/Memory.Web`, a potem `dotnet run -c Release -lp ranking`. Otwórz `http://127.0.0.1:51185/ranking` i wybierz **Show the tie**. Stanowisko spada na pozycję 62 na obu listach. Teraz `2 / (60 + 62) = 1 / 61`. Wszystkie trzy notatki remisują. Przesuń stanowisko na pozycję 63 na obu listach. Wyprzedzą je regulamin i mapa, nadal z równą liczbą punktów.

[Obliczenia i ustawienia](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/docs/RANKING.md) · [Kod łączenia wyników](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/src/Memory.Domain/SearchFusion.cs)

</details>

## 4. Ile nowego tekstu jest w drugim fragmencie?

**[Zaznacz fragment](https://app.aidamian.uk/portfolio/#pl/passages)** · [RAG Admin Panel](https://github.com/DamianTarnowski/RAGAdminPanel/tree/1cf817d66eaba9d454408486f391a7a0a355614a) · [Polski opis](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/README.pl.md)

Wybierz **fragment 2** przy limicie powtórzenia równym 36.

Zakres zaczyna się na pozycji 129 i kończy tuż przed 334. Pierwsze 36 jednostek UTF-16 występuje też w poprzednim fragmencie.

<details>
<summary>Sprawdź granice</summary>

Nowy tekst zajmuje **169 jednostek UTF-16**. Cały fragment ma długość `334 − 129 = 205`. Odejmij 36 powtórzonych jednostek.

Aby sprawdzić własny tekst, wykonaj `dotnet run --project tools/FragmentLab --launch-profile demo` i otwórz `http://localhost:51842/?lang=pl`. Pobierz zakresy jako JSON i odtwórz dokument, pomijając powtórzenia na początku kolejnych fragmentów.

![Notatka o zimorodku z zaznaczoną częścią wspólną i nowym tekstem.](https://raw.githubusercontent.com/DamianTarnowski/RAGAdminPanel/1cf817d66eaba9d454408486f391a7a0a355614a/docs/images/fragmenty.png)

[Podział tekstu](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/src/RAGAdminPanel.Fragments/PassageSplitter.cs) · [Test odtworzenia źródła](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/tests/browser/passages.cjs) · [Ocena wyszukiwania](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/docs/RETRIEVAL.md) · [Uruchomienie panelu](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/docs/START.md) · [Od dokumentu do grafu](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/docs/GRAPH.md)

</details>

## 5. Czy wystarczy pieniędzy na kolejne zadanie?

**[Sprawdź po 4 i 5 minutach](https://app.aidamian.uk/portfolio/#pl/budget)** · [Ziarno](https://github.com/DamianTarnowski/ziarno-net/tree/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170)

Dzienny limit wynosi dolara. Wygenerowanie streszczenia kosztowało 20 centów. Eksport danych zarezerwował 60 centów na pięć minut. Czy można zarezerwować kolejne 35 centów po czterech minutach? A dokładnie po pięciu?

<details>
<summary>Porównaj dwie chwile</summary>

Po czterech minutach zostaje 20 centów. Po pięciu rezerwacja wygasa, więc można przyjąć kolejne zadanie. Eksport ostatecznie kosztuje 40 centów. Jeżeli kolejne zadanie dostało zgodę, jego rzeczywisty koszt to 25 centów. Powtórne dostarczenie tego samego potwierdzenia nie zwiększa wydatków.

W katalogu głównym projektu wykonaj `cd samples/Budget`. Uruchom `dotnet run -- 4`, a następnie `dotnet run -- 5`. Ostateczny koszt w dwóch niezależnych próbach wyniesie odpowiednio **60 centów** (`20 + 40`) i **85 centów** (`20 + 25 + 40`). Przykład używa lokalnego zegara i umownych kwot.

[Rozliczenie krok po kroku](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/Budget/README.md) · [Testy](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/tests/Ziarno.Tests/BudgetTests.cs)

</details>

## 6. Ile pliku już dotarło?

**[Potwierdź część](https://app.aidamian.uk/portfolio/#pl/transfer)** · [Blob Chat Storage](https://github.com/DamianTarnowski/BlobChatStorage/tree/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf) · [Polski opis](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/README.pl.md)

Plik `abcdefg` wysyłamy w trzech częściach numerowanych od zera. Serwer potwierdził najpierw `g`, potem `abc`, po czym drugi raz potwierdził `g`. Ile powinien pokazać pasek postępu?

<details>
<summary>Policz bajty</summary>

**Cztery z siedmiu bajtów**, czyli 57,1%. Ostatnie potwierdzenie powtarza pierwsze. Brakuje części numer 1, czyli `def`. Nawet gdy dotrą wszystkie części, klient czeka jeszcze na potwierdzenie złożenia pliku.

W katalogu głównym projektu uruchom `dotnet run --project BlobChatStorage.ConsoleTest -- --json 7 3 2 0 2`. Kalkulator działa lokalnie bez uruchamiania serwera. Na Androidzie wybierz **Część 3** i **Część 1**, żeby zobaczyć ten sam wynik. Numeracja przycisków zaczyna się od jedynki.

[Kalkulator](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/src/BlobChatStorage.Core/Models/TransferPlan.cs) · [Przebieg wysyłki](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/docs/TRANSFERS.md) · [Pierwszy start API](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/docs/LOCAL_SETUP.md) · [Kalkulator na Androidzie](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/docs/ANDROID.md#po-polsku)

</details>

## 7. Czy po odkodowaniu zostaną polskie litery?

**[Wybierz token](https://app.aidamian.uk/portfolio/#pl/tokens)** · [LLMClient](https://github.com/DamianTarnowski/LLMClient/tree/1d7560ea13bb48f501b15871787099c4992d4965) · [Polski opis](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/README.pl.md)

Klient w C# przekazuje do biblioteki natywnej tekst „Łódź i Gdańsk”. Ile identyfikatorów zwróci dołączony tokenizator, jeśli liczymy również początek i koniec sekwencji?

<details>
<summary>Prześledź obie konwersje</summary>

Wynik to pięć identyfikatorów, `0, 240963, 17, 124894, 2`. Jeden interfejs używa domyślnego tokenizatora, drugi odszukuje go po nazwie. Oba odtwarzają oryginalny tekst. Liczby zależą od słownika.

Do próby na komputerze potrzebujesz .NET 11, narzędzi Rust i kompilatora C/C++. Na Androidzie otwórz **Laboratorium tokenów** i dwukrotnie naciśnij **Inny przykład**.

[Uruchomienie](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/README.md#desktop-check) · [Kompilacja na Androida](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/ANDROID.md#po-polsku) · [Wywołanie w C#](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/tools/Tokenizer.Check/Program.cs) · [Funkcje w Rust](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/src/ffi.rs) · [Porównaj dwie odpowiedzi offline](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/LOCAL_TRIAL.md#florencja-czy-rzym)

</details>

## 8. Ile kosztuje rower na weekend?

**[Zmień termin](https://app.aidamian.uk/portfolio/#pl/bikes)** · [RentSpot](https://github.com/DamianTarnowski/SportRental/tree/4ba7606feaf0b356b644929d612da8180ea3267c)

W przykładowym katalogu odbierasz rower w sobotę o 9 i zwracasz w niedzielę o 17. Rower miejski w Gdyni kosztuje 75 zł za dzień, a górski w Zakopanem 145 zł. Jaką kwotę pokaże mapa przy każdym punkcie?

<details>
<summary>Porównaj wypożyczalnie</summary>

W taryfie dziennej za ten termin płacisz za dwa dni. Mapa pokazuje **150 zł w Gdyni** (`2 × 75`) i **290 zł w Zakopanem** (`2 × 145`), przed doliczeniem kaucji. Otwórz ofertę ze znacznika na mapie. Data i godzina odbioru oraz zwrotu pozostają bez zmian.

![Mapa Polski z cenami przy punktach w Gdyni i Zakopanem.](https://raw.githubusercontent.com/DamianTarnowski/SportRental/4ba7606feaf0b356b644929d612da8180ea3267c/docs/screenshots/04-map-locations-light.png)

Pełny katalog wymaga SDK .NET 11 i osobnej pustej bazy PostgreSQL. Porównanie w przeglądarce korzysta z przykładowych stawek bez kaucji i rabatów sezonowych.

[Instrukcja uruchomienia](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/QUICKSTART.md) · [Próba z rowerami](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/QUICKSTART.md#dwa-rowery-jeden-weekend) · [Plik HTML z przykładem nart](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/availability.html) · [Zapytanie mapy](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin/Api/Endpoints.CatalogMap.cs) · [Czasy wyszukiwania](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/doc/measurements/catalog-search.json)

</details>

## Przeczytaj wyniki badań

- [Ślad · Kiedy odpowiedź powinna się zmienić?](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md)
- [Zakwas · Który model się poprawił, nauczyciel czy uczeń?](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/docs/reader-guide.md)
- [Raport o kompilatorze .NET · Jak czytać wyniki z Windows i Ubuntu](https://github.com/DamianTarnowski/runtime-async-span-repro/blob/26a82a80dcc5c7834b8e073fe342326bf73d4f6a/README.pl.md)

[Powrót do profilu](README.pl.md)
