# Damian Tarnowski

**CTO i współzałożyciel SynapsisAI · Architekt&nbsp;.NET**

Zacząłem programować w wieku jedenastu lat. Dziś tworzę aplikacje w .NET i biblioteki, które łączą je z modelami językowymi. W domowym laboratorium sprawdzam, kiedy model powinien zmienić zdanie.

[English](README.md) · [Sprawdź siedem przykładów](GUIDE.pl.md) · [Narzędzia AI](#narzędzia-ai) · [Domowe laboratorium](#domowe-laboratorium) · [Inne projekty](#pozostałe-projekty)

## [RentSpot · Czy trzy pary nart wystarczą pięciu osobom?](https://github.com/DamianTarnowski/SportRental/tree/4ba7606feaf0b356b644929d612da8180ea3267c)

Wypożyczalnia ma trzy pary nart. W południe dwie osoby zwracają narty, a kolejne dwie je odbierają. Joanna potrzebuje pary od 9 do 16.

[![Dwie pary są zajęte od 9 do 12, a kolejne dwie od 12 do 16. Jedna z trzech par pozostaje wolna przez całe siedem godzin.](assets/availability-pl.svg)](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/CASE_STUDY.md)

**Tak.** RentSpot uwzględnia zwroty o 12 przed wydaniami na tę samą godzinę. Pozostałe osoby korzystają najwyżej z dwóch par naraz. Przesuń jeden zwrot na 12:15, a Joanna będzie musiała poczekać do tej godziny.

RentSpot korzysta z Blazora, .NET 11 i PostgreSQL. W przykładzie poniżej możesz sam przesuwać godziny. Na GitHubie wybierz **Download raw file** i otwórz pobraną kopię w przeglądarce. Testy porównują wyniki z obliczeniami serwera dla 17 godzin zwrotu, dwóch stanów koszyka i 25 godzin odbioru.

[Otwórz plik HTML](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/availability.html) · [Rezerwacja w 23 sekundy](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/SHOWCASE.md#rezerwacja-na-telefonie) · [Ceny na mapie](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/SHOWCASE.md#telefon-i-mapa) · [Algorytm](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin/Services/Guards/InventoryAvailability.cs) · [Sprawdź 850 wariantów](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs)

## Narzędzia AI

### [Ziarno](https://github.com/DamianTarnowski/ziarno-net/tree/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170)

Ziarno to biblioteka dla .NET 10 i 11. Aplikacja zleca zadanie, na przykład odczytanie faktury. W konfiguracji wybieram model, wariant zapasowy i limit wydatków. W kodzie aplikacji nadal używam `IChatClient`.

Jak rozliczyć zadanie, gdy potwierdzenie kosztu przyjdzie za późno? W przykładzie z limitem jednego dolara po czterech minutach brakuje środków na kolejne zadanie. Po pięciu minutach to samo zadanie mieści się już w budżecie. Spóźniony koszt trafia do rozliczenia dokładnie raz.

[Przykład z dolarem](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/Budget/README.md) · [Przykładowe wywołanie](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/Quickstart/Program.cs) · [Zasady rozliczania kosztów](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/docs/budgets.md) · [Użycie narzędzi](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/SafeTools/Program.cs)

### [LLM Memory](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/README.pl.md)

Kilku asystentów może przez MCP korzystać ze wspólnej historii zapisanej w PostgreSQL. Podczas wyszukiwania notatka z dwoma drugimi miejscami potrafi wyprzedzić zwycięzców obu list. W przeglądarce możesz zmieniać pozycje i wagi, żeby sprawdzić, kiedy zmieni się kolejność.

[Wypróbuj ranking](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/README.pl.md#sprawdź-skąd-bierze-się-kolejność-wyników) · [Kod łączenia wyników](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/src/Memory.Domain/SearchFusion.cs) · [Przykłady z testów](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/tests/Memory.Pipeline.Tests/SearchFusionTests.cs) · [Jak poprawka zmienia odpowiedź](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/README.pl.md#wypróbuj-bez-klucza-api)

### [LLMClient · Florencja czy Rzym?](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/README.pl.md)

Na emulatorze Androida w trybie samolotowym Qwen2.5 0.5B dostał to samo pytanie o stolicę Włoch. W dwóch rozmowach wskazał różne miasta. W obu przypadkach lokalna notatka o Rzymie zawierała **5 z 6** słów z pytania. Porównaj ją z obiema odpowiedziami i sprawdź, dlaczego samo dopasowanie słów nie rozstrzyga, kto ma rację.

[Zobacz obie odpowiedzi](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/LOCAL_TRIAL.md#florencja-czy-rzym) · [Wypróbuj na Androidzie](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/ANDROID.md#po-polsku) · [C# i Rust](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/README.md#desktop-check) · [Test odczytu rozmowy](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/LLMClient.Tests/Storage/ReplySourceTests.cs)

## Domowe laboratorium

Ustalam zasady badań. Agenci programistyczni prowadzą eksperymenty i opisują wyniki. Przed każdym eksperymentem publikujemy pytanie i kryteria oceny. Pokazujemy również wyniki, które podważają wyjściowy pomysł.

### [Ślad · Kto zmienił dentystę?](https://github.com/DamianTarnowski/slad/tree/41c865964dac3581c7e137394fff0750fa4b7c45)

Jeśli mówię asystentowi, że zmieniłem dentystę, powinien zaktualizować odpowiedź. A jeśli dentystę zmienił Marek? W pierwszych próbach modele często podawały mi wtedy nazwisko dentysty Marka. W kolejnym eksperymencie ćwiczenia na podobnych wiadomościach pomogły modelowi Qwen2.5-1.5B-Instruct.

[Przewodnik po angielsku](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md) · [Próba z trzema wiadomościami](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/cards/E07-update-and-protect.md) · [Pierwsze wyniki](https://github.com/DamianTarnowski/slad/tree/41c865964dac3581c7e137394fff0750fa4b7c45/results/E07) · [Dalszy eksperyment](https://github.com/DamianTarnowski/slad/tree/41c865964dac3581c7e137394fff0750fa4b7c45/results/E11) · [Wyższy odsetek, mniej poprawnych nazwisk (EN)](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md#did-the-assistant-give-more-correct-names)

### [Zakwas · Czy model staje się lepszym nauczycielem?](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/README.pl.md)

W jednym z eksperymentów Qwen2.5-Coder-1.5B-Instruct po treningu na własnych rozwiązaniach, które przeszły ukryte testy, poprawił wynik z 63,1% do 79,0% na znanych szablonach zadań w C#. Po treningu na niesprawdzonych próbach osiągnął 59,5%. Czy ulepszony model lepiej uczy następnego? W osobnej próbie na nowych typach zadań nie wykazaliśmy wyraźnej przewagi nad pierwotnym nauczycielem.

[Jak odczytać trzy wyniki](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/README.pl.md#jak-odczytać-trzy-wyniki) · [Opis badań i ograniczeń (EN)](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/REPORT.md) · [Wnioski po polsku](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/WNIOSKI.md)

## Pozostałe projekty

- [**WPFLLM** · Porównaj cytat z dokumentem w czytniku offline](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/README.pl.md#sprawdź-cytat-w-przeglądarce)
- [**RAG Admin Panel** · Odszukaj fragment w dokumencie i sprawdź, ile tekstu się powtarza](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/README.pl.md#wypróbuj-podział-tekstu-bez-konta)
- [**Blob Chat Storage** · Wznów wysyłkę po odświeżeniu karty lub ponownym uruchomieniu serwera](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/README.pl.md#uruchom-w-przeglądarce)
- [**Raport o kompilatorze .NET** · Sprawdź, co wynika z porównania tabel dla Windows i Ubuntu](https://github.com/DamianTarnowski/runtime-async-span-repro/blob/26a82a80dcc5c7834b8e073fe342326bf73d4f6a/README.pl.md)

[Siedem pytań z odpowiedziami i instrukcjami](GUIDE.pl.md)
