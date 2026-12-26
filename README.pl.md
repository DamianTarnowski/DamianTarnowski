# Damian Tarnowski

**CTO i współzałożyciel SynapsisAI · Architekt&nbsp;.NET**

Zacząłem programować w wieku jedenastu lat. Dziś tworzę aplikacje w .NET i biblioteki, które łączą je z modelami językowymi. W domowym laboratorium sprawdzam, kiedy model powinien zmienić zdanie.

[English](README.md) · **[Wypróbuj osiem przykładów](https://app.aidamian.uk/portfolio/#pl/skis)** · [Odpowiedzi i kod](GUIDE.pl.md) · [Domowe laboratorium](#domowe-laboratorium)

## [RentSpot · Czy trzy pary nart wystarczą pięciu osobom?](https://github.com/DamianTarnowski/SportRental)

Wypożyczalnia ma trzy pary nart. W południe dwie osoby zwracają narty, a kolejne dwie je odbierają. Joanna potrzebuje pary od 9 do 16.

[![Dwie pary są zajęte od 9 do 12, a kolejne dwie od 12 do 16. Jedna z trzech par pozostaje wolna przez całe siedem godzin.](assets/availability-pl.svg)](https://app.aidamian.uk/portfolio/#pl/skis?drop=13)

**Tak.** RentSpot najpierw uwzględnia zwroty, potem odbiory. Gdy jedna osoba spóźni się o kwadrans, od 12:00 do 12:15 zabraknie pary dla Joanny.

Katalog działa na Blazorze, .NET 11 i PostgreSQL. Test sprawdza 850 kombinacji godziny zwrotu, godziny odbioru i stanu koszyka.

**[Sprawdź późniejszy zwrot](https://app.aidamian.uk/portfolio/#pl/skis?drop=13)** · [Policz koszt weekendu](https://app.aidamian.uk/portfolio/#pl/bikes) · [Rezerwacja w 23 sekundy](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/SHOWCASE.md#rezerwacja-na-telefonie) · [Algorytm](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin/Services/Guards/InventoryAvailability.cs) · [Sprawdź 850 wariantów](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs)

## Narzędzia AI

### [Ziarno](https://github.com/DamianTarnowski/ziarno-net)

Ziarno to biblioteka dla .NET 10 i 11. Aplikacja zleca zadanie, na przykład odczytanie faktury. W konfiguracji wybieram model, wariant zapasowy i limit wydatków. W kodzie aplikacji nadal używam `IChatClient`.

Jak rozliczyć zadanie, gdy potwierdzenie kosztu przyjdzie za późno? W przykładzie z limitem jednego dolara po czterech minutach brakuje środków na kolejne zadanie. Po pięciu minutach to samo zadanie mieści się już w budżecie. Spóźniony koszt trafia do rozliczenia dokładnie raz.

[Sprawdź limit jednego dolara](https://app.aidamian.uk/portfolio/#pl/budget) · [Przykład z dolarem](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/Budget/README.md) · [Zasady rozliczania kosztów](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/docs/budgets.md) · [Użycie narzędzi](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/SafeTools/Program.cs)

### [LLM Memory](https://github.com/DamianTarnowski/llm-memory)

Kilku asystentów może przez MCP korzystać ze wspólnej historii zapisanej w PostgreSQL. Podczas wyszukiwania notatka z dwoma drugimi miejscami potrafi wyprzedzić zwycięzców obu list. W przeglądarce możesz zmieniać pozycje i wagi, żeby sprawdzić, kiedy zmieni się kolejność.

[Zmień ranking](https://app.aidamian.uk/portfolio/#pl/ranking) · [Zobacz potrójny remis](https://app.aidamian.uk/portfolio/#pl/ranking?rank=62) · [Kod łączenia wyników](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/src/Memory.Domain/SearchFusion.cs) · [Jak poprawka zmienia odpowiedź](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/README.pl.md#wypróbuj-bez-klucza-api)

### [LLMClient · Florencja czy Rzym?](https://github.com/DamianTarnowski/LLMClient)

Na emulatorze Androida w trybie samolotowym Qwen2.5 0.5B dostał to samo pytanie o stolicę Włoch. W dwóch rozmowach wskazał różne miasta. W obu przypadkach lokalna notatka o Rzymie zawierała **5 z 6** słów z pytania. Porównaj ją z obiema odpowiedziami i sprawdź, dlaczego samo dopasowanie słów nie rozstrzyga, kto ma rację.

[Zobacz obie odpowiedzi](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/LOCAL_TRIAL.md#florencja-czy-rzym) · [Zbadaj polskie tokeny](https://app.aidamian.uk/portfolio/#pl/tokens) · [Wypróbuj na Androidzie](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/ANDROID.md#po-polsku) · [C# i Rust](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/README.md#desktop-check)

## Domowe laboratorium

Ustalam zasady badań. Agenci programistyczni prowadzą eksperymenty i opisują wyniki. Przed każdym eksperymentem publikujemy pytanie i kryteria oceny. Pokazujemy również wyniki, które podważają wyjściowy pomysł.

### [Ślad · Kto zmienił dentystę?](https://github.com/DamianTarnowski/slad)

Jeśli mówię asystentowi, że zmieniłem dentystę, powinien zaktualizować odpowiedź. A jeśli dentystę zmienił Marek? W pierwszych próbach modele często podawały mi wtedy nazwisko dentysty Marka. W kolejnym eksperymencie ćwiczenia na podobnych wiadomościach pomogły modelowi Qwen2.5-1.5B-Instruct.

[Przewodnik po angielsku](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md) · [Próba z trzema wiadomościami](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/cards/E07-update-and-protect.md) · [Pierwsze wyniki](https://github.com/DamianTarnowski/slad/tree/41c865964dac3581c7e137394fff0750fa4b7c45/results/E07) · [Dalszy eksperyment](https://github.com/DamianTarnowski/slad/tree/41c865964dac3581c7e137394fff0750fa4b7c45/results/E11) · [Wyższy odsetek, mniej poprawnych nazwisk (EN)](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md#did-the-assistant-give-more-correct-names)

### [Zakwas · Czy model staje się lepszym nauczycielem?](https://github.com/DamianTarnowski/zakwas)

W jednym z eksperymentów Qwen2.5-Coder-1.5B-Instruct po treningu na własnych rozwiązaniach, które przeszły ukryte testy, poprawił wynik z 63,1% do 79,0% na znanych szablonach zadań w C#. Po treningu na niesprawdzonych próbach osiągnął 59,5%. Czy ulepszony model lepiej uczy następnego? W osobnej próbie na nowych typach zadań nie wykazaliśmy wyraźnej przewagi nad pierwotnym nauczycielem.

[Jak odczytać trzy wyniki](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/README.pl.md#jak-odczytać-trzy-wyniki) · [Opis badań i ograniczeń (EN)](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/REPORT.md) · [Wnioski po polsku](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/WNIOSKI.md)

## Pozostałe projekty

- [**WPFLLM**](https://github.com/DamianTarnowski/WPFLLM) · [Którą bramą wejść nocą do obserwatorium?](https://app.aidamian.uk/portfolio/#pl/reader)
- [**RAG Admin Panel**](https://github.com/DamianTarnowski/RAGAdminPanel) · [Ile tekstu powtarza się w dwóch fragmentach?](https://app.aidamian.uk/portfolio/#pl/passages)
- [**Blob Chat Storage**](https://github.com/DamianTarnowski/BlobChatStorage) · [Co jeśli ostatnia część pliku dotrze pierwsza?](https://app.aidamian.uk/portfolio/#pl/transfer)
- [**Kombajn Testing**](https://github.com/DamianTarnowski/kombajn-testing) · Izolowane testy PostgreSQL bez Dockera (osobny schemat na test) i minimalizacja padających scenariuszy w .NET 10/11
- [**Raport o kompilatorze .NET** · Sprawdź, co wynika z porównania tabel dla Windows i Ubuntu](https://github.com/DamianTarnowski/runtime-async-span-repro/blob/26a82a80dcc5c7834b8e073fe342326bf73d4f6a/README.pl.md)

[Osiem odpowiedzi i instrukcje uruchomienia](GUIDE.pl.md) · [Jak sprawdziłem przykłady](checks/README.md)
