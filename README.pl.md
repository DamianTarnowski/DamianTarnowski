# Damian Tarnowski

**CTO i współzałożyciel SynapsisAI · Architekt&nbsp;.NET**

Zacząłem programować w wieku jedenastu lat. Dziś tworzę w .NET systemy, które pracują z modelami językowymi, i otwarte biblioteki C# do plików, które te systemy czytają i tworzą. W domowym laboratorium badam, jak małe modele pamiętają, uczą się i zmieniają zdanie.

[English](README.md) · **[Wypróbuj osiem przykładów](https://app.aidamian.uk/portfolio/#pl/skis)** · [Odpowiedzi i kod](GUIDE.pl.md) · [Biblioteki .NET](#biblioteki-open-source-dla-net) · [Domowe laboratorium](#domowe-laboratorium) · [Portfolio](https://portfolio.damiantarnowski.pl/)

## [RentSpot · Czy trzy pary nart wystarczą pięciu osobom?](https://github.com/DamianTarnowski/SportRental)

Wypożyczalnia ma trzy pary nart. W południe dwie osoby zwracają narty, a kolejne dwie je odbierają. Joanna potrzebuje pary od 9 do 16.

[![Dwie pary są zajęte od 9 do 12, a kolejne dwie od 12 do 16. Jedna z trzech par pozostaje wolna przez całe siedem godzin.](assets/availability-pl.svg)](https://app.aidamian.uk/portfolio/#pl/skis?drop=13)

**Tak.** RentSpot najpierw uwzględnia zwroty, potem odbiory. Gdy jedna osoba spóźni się o kwadrans, od 12:00 do 12:15 zabraknie pary dla Joanny.

Katalog działa na Blazorze, .NET 11 i PostgreSQL. Test sprawdza 850 kombinacji godziny zwrotu, godziny odbioru i stanu koszyka.

**[Sprawdź późniejszy zwrot](https://app.aidamian.uk/portfolio/#pl/skis?drop=13)** · [Policz koszt weekendu](https://app.aidamian.uk/portfolio/#pl/bikes) · [Rezerwacja w 23 sekundy](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/docs/SHOWCASE.md#rezerwacja-na-telefonie) · [Algorytm](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/SportRental.Admin/Services/Guards/InventoryAvailability.cs) · [Sprawdź 850 wariantów](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs)

## Biblioteki open source dla .NET

Czysty C# dla .NET 10 i 11, bez kodu natywnego, licencja Apache 2.0.

| Biblioteka | Co robi | Na jakim jest etapie |
| --- | --- | --- |
| [**Druk**](https://github.com/DamianTarnowski/druk) | Faktury, umowy i raporty jako PDF, PDF/A i Word. Podpisy, śledzenie zmian i dokument z JSON-a od modelu językowego. | Stabilna, na [NuGet](https://www.nuget.org/packages/Druk) |
| [**Skan**](https://github.com/DamianTarnowski/skan) | Tekst, tabele i struktura z PDF, plików Office, EPUB i poczty, dla programów i modeli językowych. W publicznym teście na 200 stronach PDF [wyprzedziła wszystkie inne biblioteki .NET, które sprawdziliśmy](https://github.com/DamianTarnowski/skan#how-good-it-is). | Stabilna, [paczki na GitHubie](https://github.com/DamianTarnowski/skan/releases/latest) |
| [**Kadr**](https://github.com/DamianTarnowski/kadr) | Sprawdza i zmniejsza zdjęcia od użytkowników. Zdjęcie 12 Mpx zamienia w WebP o boku 480 px w [53 ms na jednym wątku](https://github.com/DamianTarnowski/kadr/blob/main/docs/comparison.md). | Stabilna, na [NuGet](https://www.nuget.org/packages/Kadr) |
| [**Takt**](https://github.com/DamianTarnowski/takt) | Przyjmuje nagrania z przeglądarek, telefonów i komunikatorów bez FFmpeg i przygotowuje dźwięk 16 kHz do rozpoznawania mowy. | Wersja wstępna, na [NuGet](https://www.nuget.org/packages/Takt) |
| [**Parafa**](https://github.com/DamianTarnowski/parafa) | Sprawdza podpisy elektroniczne: co podpisano, co zmieniono później, kto podpisał i czy podpis jest kwalifikowany w UE. | W budowie |
| [**Wyciag**](https://github.com/DamianTarnowski/wyciag) · [**Pismo**](https://github.com/DamianTarnowski/pismo) · [**Arkusz**](https://github.com/DamianTarnowski/arkusz) | Wyciągi bankowe (MT940, camt.053, CSV), edytowalne pisma w Wordzie oraz import CSV i Excela, który pokazuje komórki do poprawy. | Wczesne wersje, na razie kod źródłowy |

## Narzędzia AI

### [Ziarno](https://github.com/DamianTarnowski/ziarno-net)

Ziarno to biblioteka dla .NET 10 i 11. Aplikacja zleca zadanie, na przykład odczytanie faktury. W konfiguracji wybieram model, wariant zapasowy i limit wydatków. W kodzie aplikacji nadal używam `IChatClient`. Od wersji 0.3 kilka instancji może dzielić jeden budżet przez PostgreSQL albo SQLite.

Jak rozliczyć zadanie, gdy potwierdzenie kosztu przyjdzie za późno? W przykładzie z limitem jednego dolara po czterech minutach brakuje środków na kolejne zadanie. Po pięciu minutach to samo zadanie mieści się już w budżecie. Spóźniony koszt trafia do rozliczenia dokładnie raz.

[Sprawdź limit jednego dolara](https://app.aidamian.uk/portfolio/#pl/budget) · [Przykład z dolarem](https://github.com/DamianTarnowski/ziarno-net/blob/179acbb98e3b190fcdbcd1f48b27f72594155012/samples/Budget/README.md) · [Zasady rozliczania kosztów](https://github.com/DamianTarnowski/ziarno-net/blob/179acbb98e3b190fcdbcd1f48b27f72594155012/docs/budgets.md) · [Użycie narzędzi](https://github.com/DamianTarnowski/ziarno-net/blob/179acbb98e3b190fcdbcd1f48b27f72594155012/samples/SafeTools/Program.cs)

### [LLM Memory](https://github.com/DamianTarnowski/llm-memory)

Kilku asystentów może przez MCP korzystać ze wspólnej historii zapisanej w PostgreSQL. Podczas wyszukiwania notatka z dwoma drugimi miejscami potrafi wyprzedzić zwycięzców obu list. W przeglądarce możesz zmieniać pozycje i wagi, żeby sprawdzić, kiedy zmieni się kolejność.

[Zmień ranking](https://app.aidamian.uk/portfolio/#pl/ranking) · [Zobacz potrójny remis](https://app.aidamian.uk/portfolio/#pl/ranking?rank=62) · [Kod łączenia wyników](https://github.com/DamianTarnowski/llm-memory/blob/ed2d43b25e19dde655b41e2bb9426b4334b850e2/src/Memory.Domain/SearchFusion.cs) · [Jak poprawka zmienia odpowiedź](https://github.com/DamianTarnowski/llm-memory/blob/ed2d43b25e19dde655b41e2bb9426b4334b850e2/README.pl.md#wypróbuj-bez-klucza-api)

### [LLMClient · Florencja czy Rzym?](https://github.com/DamianTarnowski/LLMClient)

Na emulatorze Androida w trybie samolotowym Qwen2.5 0.5B dostał to samo pytanie o stolicę Włoch. W dwóch rozmowach wskazał różne miasta. W obu przypadkach lokalna notatka o Rzymie zawierała **5 z 6** słów z pytania. Porównaj ją z obiema odpowiedziami i sprawdź, dlaczego samo dopasowanie słów nie rozstrzyga, kto ma rację.

[Zobacz obie odpowiedzi](https://github.com/DamianTarnowski/LLMClient/blob/2f2561a6c49726c44b3ae81495e9992744ac2007/docs/LOCAL_TRIAL.md#florencja-czy-rzym) · [Zbadaj polskie tokeny](https://app.aidamian.uk/portfolio/#pl/tokens) · [Wypróbuj na Androidzie](https://github.com/DamianTarnowski/LLMClient/blob/2f2561a6c49726c44b3ae81495e9992744ac2007/docs/ANDROID.md#po-polsku) · [C# i Rust](https://github.com/DamianTarnowski/LLMClient/blob/2f2561a6c49726c44b3ae81495e9992744ac2007/TokenizerRust/README.md#desktop-check)

## Domowe laboratorium

Projektuję badania według własnej konstytucji badawczej. Agenci AI planują według niej poszczególne eksperymenty, prowadzą je i opisują. Pytanie i kryteria oceny są publiczne przed każdym eksperymentem. Pokazujemy również wyniki, które podważają wyjściowy pomysł. [Więcej z laboratorium](https://portfolio.damiantarnowski.pl/lab)

### [Ślad · Kto zmienił dentystę?](https://github.com/DamianTarnowski/slad)

Jeśli mówię asystentowi, że zmieniłem dentystę, powinien zaktualizować odpowiedź. A jeśli dentystę zmienił Marek? W pierwszych próbach modele często podawały mi wtedy nazwisko dentysty Marka. W kolejnym eksperymencie ćwiczenia na podobnych wiadomościach podniosły w modelu Qwen2.5-1.5B-Instruct odsetek w pełni poprawnych przypadków z 3–15% do 67–84%. Wyniki ma już ponad 45 eksperymentów.

[Artykuł](https://portfolio.damiantarnowski.pl/blog/slad-kiedy-zmienic-zapamietany-fakt) · [Przewodnik po angielsku](https://github.com/DamianTarnowski/slad/blob/main/docs/reader-guide.md) · [Wszystkie wyniki (EN)](https://github.com/DamianTarnowski/slad/blob/main/docs/full-summary.md) · [Próba z trzema wiadomościami](https://github.com/DamianTarnowski/slad/blob/main/cards/E07-update-and-protect.md) · [Pierwsze wyniki](https://github.com/DamianTarnowski/slad/tree/main/results/E07) · [Dalszy eksperyment](https://github.com/DamianTarnowski/slad/tree/main/results/E11) · [Wyższy odsetek, mniej poprawnych nazwisk (EN)](https://github.com/DamianTarnowski/slad/blob/main/docs/reader-guide.md#did-the-assistant-give-more-correct-names)

### [Zakwas · Czy model staje się lepszym nauczycielem?](https://github.com/DamianTarnowski/zakwas)

W jednym z eksperymentów Qwen2.5-Coder-1.5B-Instruct po treningu na własnych rozwiązaniach, które przeszły ukryte testy, poprawił wynik z 63,1% do 79,0% na znanych szablonach zadań w C#. Po treningu na niesprawdzonych próbach osiągnął 59,5%. Czy ulepszony model lepiej uczy następnego? W osobnej próbie na nowych typach zadań nie wykazaliśmy wyraźnej przewagi nad pierwotnym nauczycielem.

[Artykuł](https://portfolio.damiantarnowski.pl/blog/zakwas-samouczenie-malego-modelu) · [Jak odczytać trzy wyniki](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/README.pl.md#jak-odczytać-trzy-wyniki) · [Opis badań i ograniczeń (EN)](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/REPORT.md) · [Wnioski po polsku](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/WNIOSKI.md)

## Pozostałe projekty

- [**WPFLLM**](https://github.com/DamianTarnowski/WPFLLM) · [Którą bramą wejść nocą do obserwatorium?](https://app.aidamian.uk/portfolio/#pl/reader)
- [**RAG Admin Panel**](https://github.com/DamianTarnowski/RAGAdminPanel) · [Ile tekstu powtarza się w dwóch fragmentach?](https://app.aidamian.uk/portfolio/#pl/passages)
- [**Blob Chat Storage**](https://github.com/DamianTarnowski/BlobChatStorage) · [Co jeśli ostatnia część pliku dotrze pierwsza?](https://app.aidamian.uk/portfolio/#pl/transfer)
- [**Kombajn Testing**](https://github.com/DamianTarnowski/kombajn-testing) · Izolowane testy PostgreSQL bez Dockera (osobny schemat na test) i minimalizacja padających scenariuszy w .NET 10/11
- [**Błąd kompilatora C# w .NET 11**](https://github.com/dotnet/roslyn/issues/86469) · Runtime Async przyjmował kod, który po cichu zwracał błędne wyniki. Zgłosiłem go z przyczyną, a poprawka weszła po trzech dniach. [Porównaj tabele dla Windows i Ubuntu](https://github.com/DamianTarnowski/runtime-async-span-repro/blob/26a82a80dcc5c7834b8e073fe342326bf73d4f6a/README.pl.md)

[Osiem odpowiedzi i instrukcje uruchomienia](GUIDE.pl.md) · [Jak sprawdziłem przykłady](checks/README.md)
