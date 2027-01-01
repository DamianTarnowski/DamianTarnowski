# Damian Tarnowski

**CTO & co-founder at SynapsisAI · .NET&nbsp;architect**

I started programming at eleven. Today I build .NET systems that work with language models, and open-source C# libraries for the files around them. In my home lab I study how small models remember, learn and change their minds.

[Po polsku](README.pl.md) · **[Try eight interactive examples](https://app.aidamian.uk/portfolio/#en/skis)** · [Answers and code](GUIDE.md) · [.NET libraries](#open-source-net-libraries) · [Home lab](#home-lab) · [Portfolio](https://portfolio.damiantarnowski.pl/en)

## [RentSpot · Can three pairs of skis serve five people?](https://github.com/DamianTarnowski/SportRental)

A shop has three pairs. Two skiers return theirs at noon, just as two others pick theirs up. Joanna needs a pair from 09:00 to 16:00.

[![Two pairs are rented from 09:00 to 12:00 and two from 12:00 to 16:00. One of the three pairs stays free for all seven hours.](assets/availability-en.svg)](https://app.aidamian.uk/portfolio/#en/skis?drop=13)

**Yes.** RentSpot applies returns before pickups at noon. If one skier is 15 minutes late, there’s no third pair for Joanna during that quarter hour.

The catalog runs on Blazor, .NET 11 and PostgreSQL. The test checks 850 combinations of return time, pickup time and cart status.

**[Try a late return](https://app.aidamian.uk/portfolio/#en/skis?drop=13)** · [Price a weekend](https://app.aidamian.uk/portfolio/#en/bikes) · [23-second booking (PL)](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/docs/SHOWCASE.md#rezerwacja-na-telefonie) · [Read the algorithm](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/SportRental.Admin/Services/Guards/InventoryAvailability.cs) · [Check 850 scenarios](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs)

## Open-source .NET libraries

Plain C# for .NET 10 and 11, no native code, Apache 2.0. Most of the names are everyday Polish words.

| Library | What it does | Where it stands |
| --- | --- | --- |
| [**Druk**](https://github.com/DamianTarnowski/druk) · print | Invoices, contracts and reports as PDF, PDF/A and Word. Signatures, tracked changes, and a document from the JSON of a language model. | Stable, on [NuGet](https://www.nuget.org/packages/Druk) |
| [**Skan**](https://github.com/DamianTarnowski/skan) · scan | Text, tables and structure out of PDF, Office files, EPUB and mail, for programs and language models. In a public benchmark of 200 PDF pages it came out [ahead of every other .NET library we tried](https://github.com/DamianTarnowski/skan#how-good-it-is). | Stable, [packages on GitHub](https://github.com/DamianTarnowski/skan/releases/latest) |
| [**Kadr**](https://github.com/DamianTarnowski/kadr) · frame | Checks and resizes photos uploaded by users. A 12-megapixel photo becomes a 480-pixel WebP in [53 ms on one thread](https://github.com/DamianTarnowski/kadr/blob/main/docs/comparison.md). | Stable, on [NuGet](https://www.nuget.org/packages/Kadr) |
| [**Takt**](https://github.com/DamianTarnowski/takt) · a bar of music | Takes recordings from browsers, phones and messengers without FFmpeg and prepares 16 kHz sound for speech-to-text. | Preview, on [NuGet](https://www.nuget.org/packages/Takt) |
| [**Parafa**](https://github.com/DamianTarnowski/parafa) · initials | Checks electronic signatures: what was signed, what changed later, who signed, and whether the signature is qualified in the EU. | In development |
| [**Wyciag**](https://github.com/DamianTarnowski/wyciag) · [**Pismo**](https://github.com/DamianTarnowski/pismo) · [**Arkusz**](https://github.com/DamianTarnowski/arkusz) | Bank statements (MT940, camt.053, CSV), editable Word letters, and CSV and Excel imports that show users which cells to fix. | Early source previews |

## AI infrastructure

### [Ziarno](https://github.com/DamianTarnowski/ziarno-net)

*Ziarno* means “grain” in Polish. This .NET 10/11 library lets an application ask for a task, such as reading an invoice. Configuration selects the model, fallback and spending limit. The application uses `IChatClient`. Since version 0.3 several instances can share one budget through PostgreSQL or SQLite.

A delayed receipt complicates the budget. In the one-dollar example the same job is refused after four minutes and accepted after five. The late charge still counts exactly once.

[Test the $1 limit](https://app.aidamian.uk/portfolio/#en/budget) · [Run the one-dollar example](https://github.com/DamianTarnowski/ziarno-net/blob/179acbb98e3b190fcdbcd1f48b27f72594155012/samples/Budget/README.md) · [Budget rules](https://github.com/DamianTarnowski/ziarno-net/blob/179acbb98e3b190fcdbcd1f48b27f72594155012/docs/budgets.md) · [Tool example](https://github.com/DamianTarnowski/ziarno-net/blob/179acbb98e3b190fcdbcd1f48b27f72594155012/samples/SafeTools/Program.cs)

### [LLM Memory](https://github.com/DamianTarnowski/llm-memory)

Several assistants can share a history through MCP and PostgreSQL. When they search it, a note that places second in two lists can beat both first-place results. You can change the ranks and weights to see where the order flips.

[Change the ranking](https://app.aidamian.uk/portfolio/#en/ranking) · [See a three-way tie](https://app.aidamian.uk/portfolio/#en/ranking?rank=62) · [Scoring code](https://github.com/DamianTarnowski/llm-memory/blob/ed2d43b25e19dde655b41e2bb9426b4334b850e2/src/Memory.Domain/SearchFusion.cs) · [How a correction changes the answer](https://github.com/DamianTarnowski/llm-memory/blob/ed2d43b25e19dde655b41e2bb9426b4334b850e2/README.md#try-the-demo)

### [LLMClient · Florence or Rome?](https://github.com/DamianTarnowski/LLMClient)

An Android emulator in airplane mode ran Qwen2.5 0.5B. The same question about Italy’s capital got different answers in two conversations. A local note about Rome matched **5/6** words from the question in both cases. Read the passage alongside each reply to see why word overlap alone can’t settle the question.

[Compare the screenshots](https://github.com/DamianTarnowski/LLMClient/blob/2f2561a6c49726c44b3ae81495e9992744ac2007/docs/LOCAL_TRIAL.md) · [Inspect Polish tokens](https://app.aidamian.uk/portfolio/#en/tokens) · [Try it on Android](https://github.com/DamianTarnowski/LLMClient/blob/2f2561a6c49726c44b3ae81495e9992744ac2007/docs/ANDROID.md) · [C# and Rust](https://github.com/DamianTarnowski/LLMClient/blob/2f2561a6c49726c44b3ae81495e9992744ac2007/TokenizerRust/README.md#desktop-check)

## Home lab

I design the research and wrote the constitution it follows. AI agents plan the individual experiments under it, run them and write them up. The question and decision rules are public before each experiment, and the reports include negative results. [More from the lab](https://portfolio.damiantarnowski.pl/en/lab)

### [Ślad · Whose dentist changed?](https://github.com/DamianTarnowski/slad)

If I switch dentists, my assistant should update its answer. If *Mark* switches, the answer about me should stay the same. In the first test, models often used Mark’s new dentist for me too. In a follow-up with Qwen2.5-1.5B-Instruct, practice with look-alike messages raised the share of fully correct cases from 3–15% to 67–84%. More than 45 experiments have results so far.

[Article](https://portfolio.damiantarnowski.pl/en/blog/slad-kiedy-zmienic-zapamietany-fakt) · [Reader’s guide](https://github.com/DamianTarnowski/slad/blob/main/docs/reader-guide.md) · [All findings](https://github.com/DamianTarnowski/slad/blob/main/docs/full-summary.md) · [The three-message test](https://github.com/DamianTarnowski/slad/blob/main/cards/E07-update-and-protect.md) · [First results](https://github.com/DamianTarnowski/slad/tree/main/results/E07) · [Follow-up](https://github.com/DamianTarnowski/slad/tree/main/results/E11) · [When a higher rate meant fewer correct names](https://github.com/DamianTarnowski/slad/blob/main/docs/reader-guide.md#did-the-assistant-give-more-correct-names)

### [Zakwas · Can a model become a better teacher?](https://github.com/DamianTarnowski/zakwas)

In one experiment, Qwen2.5-Coder-1.5B-Instruct went from 63.1% to 79.0% on familiar C# task templates after training on its own solutions that passed hidden tests. Training on unchecked attempts yielded 59.5%. Could the improved model teach a fresh student? On unfamiliar task types, a separate comparison found no clear advantage over the original teacher.

[Article](https://portfolio.damiantarnowski.pl/en/blog/zakwas-samouczenie-malego-modelu) · [Which model improved?](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/docs/reader-guide.md) · [Report and limits](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/REPORT.md) · [Notes in Polish](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/WNIOSKI.md)

## More projects

- [**WPFLLM**](https://github.com/DamianTarnowski/WPFLLM) · [Which observatory gate opens after dark?](https://app.aidamian.uk/portfolio/#en/reader)
- [**RAG Admin Panel**](https://github.com/DamianTarnowski/RAGAdminPanel) · [How much of a passage is new?](https://app.aidamian.uk/portfolio/#en/passages)
- [**Blob Chat Storage**](https://github.com/DamianTarnowski/BlobChatStorage) · [What happens if the last part arrives first?](https://app.aidamian.uk/portfolio/#en/transfer)
- [**Kombajn Testing**](https://github.com/DamianTarnowski/kombajn-testing) · Run isolated PostgreSQL tests per schema without Docker and shrink failing .NET 10/11 scenarios
- [**C# compiler bug in .NET 11**](https://github.com/dotnet/roslyn/issues/86469) · Runtime Async accepted code that silently returned wrong results. I reported it with the cause, and a fix was merged three days later. [Compare the Windows and Ubuntu tables](https://github.com/DamianTarnowski/runtime-async-span-repro/blob/26a82a80dcc5c7834b8e073fe342326bf73d4f6a/docs/reading-results.md)

[All eight answers and reproduction steps](GUIDE.md) · [How I checked the examples](checks/README.md)
