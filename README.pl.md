# Damian Tarnowski

**CTO i współzałożyciel SynapsisAI · Architekt&nbsp;.NET**

Zacząłem programować w wieku jedenastu lat. Dziś tworzę aplikacje w .NET i biblioteki, które łączą je z modelami językowymi. W domowym laboratorium sprawdzam, co się dzieje, gdy model powinien zmienić zdanie.

[English](README.md) · [Narzędzia AI](#narzędzia-ai) · [Eksperymenty](#domowe-laboratorium) · [Inne projekty](#pozostałe-projekty)

## [RentSpot · Czy trzy pary nart wystarczą pięciu osobom?](https://github.com/DamianTarnowski/SportRental/tree/d718a260d6cf8abe4502283699ad9008ddacd465)

Wypożyczalnia ma trzy pary nart. O 12 dwie osoby zwracają narty, a kolejne dwie je odbierają. Piąta osoba potrzebuje nart od 9 do 16.

[![Dwie pary są zajęte od 9 do 12, a kolejne dwie od 12 do 16. Jedna z trzech par pozostaje wolna przez całe siedem godzin.](assets/availability-pl.svg)](https://github.com/DamianTarnowski/SportRental/blob/d718a260d6cf8abe4502283699ad9008ddacd465/CASE_STUDY.md)

**Tak.** Pierwsze cztery osoby korzystają najwyżej z dwóch par naraz. RentSpot uwzględnia zwroty o 12 przed wydaniami na tę samą godzinę. Trzecia para jest wolna przez całe siedem godzin. Testy z PostgreSQL porównują wynik mojej aplikacji w Blazorze z obliczeniami minuta po minucie.

[Rezerwacja w 23 sekundy](https://github.com/DamianTarnowski/SportRental/blob/d718a260d6cf8abe4502283699ad9008ddacd465/docs/SHOWCASE.md#rezerwacja-na-telefonie) · [Algorytm](https://github.com/DamianTarnowski/SportRental/blob/d718a260d6cf8abe4502283699ad9008ddacd465/SportRental.Admin/Services/Guards/InventoryAvailability.cs) · [Testy z PostgreSQL](https://github.com/DamianTarnowski/SportRental/blob/d718a260d6cf8abe4502283699ad9008ddacd465/SportRental.Admin.Tests/Integration/InventoryAvailabilityPostgresTests.cs)

## Narzędzia AI

### [Ziarno](https://github.com/DamianTarnowski/ziarno-net)

Aplikacja zleca zadanie, na przykład odczytanie faktury. W konfiguracji wybieram model, wariant zapasowy i limit wydatków. W kodzie aplikacji nadal używam `IChatClient`.

[Przykładowe wywołanie](https://github.com/DamianTarnowski/ziarno-net/blob/main/samples/Quickstart/Program.cs) · [Zasady rozliczania kosztów](https://github.com/DamianTarnowski/ziarno-net/blob/main/docs/budgets.md) · [Przykład z narzędziami](https://github.com/DamianTarnowski/ziarno-net/blob/main/samples/SafeTools/Program.cs)

### [LLM Memory](https://github.com/DamianTarnowski/llm-memory)

Kilku asystentów może korzystać ze wspólnej historii przez MCP. Wyszukiwarka uwzględnia tekst, podobieństwo wektorów i powiązania w grafie. Sposób łączenia list wyników można sprawdzić na kartce, korzystając z przykładów w testach.

[Kod łączący wyniki](https://github.com/DamianTarnowski/llm-memory/blob/master/src/Memory.Pipeline/Search/RrfFuser.cs) · [Przykłady z testów](https://github.com/DamianTarnowski/llm-memory/blob/master/tests/Memory.Pipeline.Tests/RrfFuserTests.cs)

## Domowe laboratorium

Ustalam zasady badań. Agenci programistyczni prowadzą eksperymenty i opisują wyniki. Przed każdym eksperymentem publikujemy pytanie i kryteria oceny. Pokazujemy również wyniki, które podważają wyjściowy pomysł.

### [Ślad · Kto zmienił dentystę?](https://github.com/DamianTarnowski/slad)

Jeśli mówię asystentowi, że zmieniłem dentystę, powinien zaktualizować odpowiedź. A jeśli dentystę zmienił Marek? W pierwszych próbach modele często podawały mi wtedy nazwisko dentysty Marka. W kolejnym eksperymencie ćwiczenia na podobnych wiadomościach pomogły modelowi Qwen2.5-1.5B-Instruct.

[Próba z trzema wiadomościami](https://github.com/DamianTarnowski/slad/blob/main/cards/E07-update-and-protect.md) · [Pierwsze wyniki](https://github.com/DamianTarnowski/slad/tree/main/results/E07) · [Dalszy eksperyment](https://github.com/DamianTarnowski/slad/tree/main/results/E11)

### [Zakwas · Czy model staje się lepszym nauczycielem?](https://github.com/DamianTarnowski/zakwas)

W jednym z eksperymentów Qwen2.5-Coder-1.5B-Instruct po treningu na własnych rozwiązaniach, które przeszły ukryte testy, poprawił wynik z 63,1% do 79,0% na znanych szablonach zadań w C#. Po treningu na niesprawdzonych próbach osiągnął 59,5%. Czy ulepszony model lepiej uczy następnego? W osobnej próbie na nowych typach zadań nie wykazaliśmy wyraźnej przewagi nad pierwotnym nauczycielem.

[Opis badań i ograniczeń](https://github.com/DamianTarnowski/zakwas/blob/main/REPORT.md) · [Wnioski po polsku](https://github.com/DamianTarnowski/zakwas/blob/main/WNIOSKI.md)

## Pozostałe projekty

- [**Runtime async** · przykład w C#, porównanie wersji kompilatora i zakres obserwacji](https://github.com/DamianTarnowski/runtime-async-span-repro)
- [**WPFLLM** · aplikacja do rozmów i lokalnego przeszukiwania dokumentów w Windows](https://github.com/DamianTarnowski/WPFLLM)
- [**LLMClient** · aplikacja .NET MAUI z pamięcią rozmów i tokenizatorem w Rust](https://github.com/DamianTarnowski/LLMClient)
- [**RAGAdminPanel** · przetwarzanie dokumentów, wyszukiwanie wektorowe i czat w Blazorze](https://github.com/DamianTarnowski/RAGAdminPanel)
- [**BlobChatStorage** · wznawianie wysyłki i przetwarzanie obrazów w załącznikach czatu](https://github.com/DamianTarnowski/BlobChatStorage)
