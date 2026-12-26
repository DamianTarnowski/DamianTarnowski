# Damian Tarnowski

**CTO & co-founder at SynapsisAI · .NET&nbsp;architect**

I started programming at eleven. Today I build .NET applications and libraries for working with language models. In my home lab I study when a model should change its mind.

[Po polsku](README.pl.md) · [Try seven examples](GUIDE.md) · [AI infrastructure](#ai-infrastructure) · [Home lab](#home-lab) · [More projects](#more-projects)

## [RentSpot · Can three pairs of skis serve five people?](https://github.com/DamianTarnowski/SportRental/tree/4ba7606feaf0b356b644929d612da8180ea3267c)

A shop has three pairs. Two skiers return theirs at noon, just as two others pick theirs up. Joanna needs a pair from 09:00 to 16:00.

[![Two pairs are rented from 09:00 to 12:00 and two from 12:00 to 16:00. One of the three pairs stays free for all seven hours.](assets/availability-en.svg)](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/CASE_STUDY.md)

**Yes.** RentSpot counts returns before pickups at noon. The other four skiers use at most two pairs at once. Move one return to 12:15 and Joanna has to wait until then.

RentSpot runs on Blazor, .NET 11 and PostgreSQL. To try the example, open the HTML file below on GitHub, choose **Download raw file**, open it in a browser and select **EN**. The tests compare 17 return times, two cart states and 25 pickup times with the catalog’s availability calculation.

[Open the HTML file](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/availability.html) · [23-second booking (PL)](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/SHOWCASE.md#rezerwacja-na-telefonie) · [Pickup map (PL)](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/SHOWCASE.md#telefon-i-mapa) · [Read the algorithm](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin/Services/Guards/InventoryAvailability.cs) · [Check 850 scenarios](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs)

## AI infrastructure

### [Ziarno](https://github.com/DamianTarnowski/ziarno-net/tree/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170)

*Ziarno* means “grain” in Polish. This .NET 10/11 library lets an application ask for a task, such as reading an invoice. Configuration selects the model, fallback and spending limit. The application uses `IChatClient`.

A delayed receipt complicates the budget. In the one-dollar example the same job is refused after four minutes and accepted after five. The late charge still counts exactly once.

[Run the one-dollar example](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/Budget/README.md) · [Follow a request](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/Quickstart/Program.cs) · [Budget rules](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/docs/budgets.md) · [Tool example](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/SafeTools/Program.cs)

### [LLM Memory](https://github.com/DamianTarnowski/llm-memory/tree/d62a0e9c7637cb15343e9245ca74f95006b683ad)

Several assistants can share a history through MCP and PostgreSQL. When they search it, a note that places second in two lists can beat both first-place results. You can change the ranks and weights to see where the order flips.

[Ranking lab](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/docs/RANKING.md) · [Scoring code](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/src/Memory.Domain/SearchFusion.cs) · [Worked examples](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/tests/Memory.Pipeline.Tests/SearchFusionTests.cs) · [How a correction changes the answer](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/README.md#try-the-demo)

### [LLMClient · Florence or Rome?](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/README.md)

An Android emulator in airplane mode ran Qwen2.5 0.5B. The same question about Italy’s capital got different answers in two conversations. A local note about Rome matched **5/6** words from the question in both cases. Read the passage alongside each reply to see why word overlap alone can’t settle the question.

[Compare the screenshots](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/LOCAL_TRIAL.md) · [Try it on Android](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/ANDROID.md) · [C# and Rust](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/README.md#desktop-check) · [Inspect the lookup](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/LLMClient.Tests/Storage/ReplySourceTests.cs)

## Home lab

I set the research rules. Coding agents run and document the experiments. We publish the question and decision rules before each experiment. The reports include negative results.

### [Ślad · Whose dentist changed?](https://github.com/DamianTarnowski/slad/tree/41c865964dac3581c7e137394fff0750fa4b7c45)

If I switch dentists, my assistant should update its answer. If *Mark* switches, the answer about me should stay the same. In the first test, models often used Mark’s new dentist for me too. Practising similar messages helped in a follow-up with Qwen2.5-1.5B-Instruct.

[Reader’s guide](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md) · [The three-message test](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/cards/E07-update-and-protect.md) · [First results](https://github.com/DamianTarnowski/slad/tree/41c865964dac3581c7e137394fff0750fa4b7c45/results/E07) · [Follow-up](https://github.com/DamianTarnowski/slad/tree/41c865964dac3581c7e137394fff0750fa4b7c45/results/E11) · [When a higher rate meant fewer correct names](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md#did-the-assistant-give-more-correct-names)

### [Zakwas · Can a model become a better teacher?](https://github.com/DamianTarnowski/zakwas/tree/ab6e351024fef8ef86fc5d406ad5fb844693d947)

In one experiment, Qwen2.5-Coder-1.5B-Instruct went from 63.1% to 79.0% on familiar C# task templates after training on its own solutions that passed hidden tests. Training on unchecked attempts yielded 59.5%. Could the improved model teach a fresh student? On unfamiliar task types, a separate comparison found no clear advantage over the original teacher.

[Which model improved?](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/docs/reader-guide.md) · [Report and limits](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/REPORT.md) · [Notes in Polish](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/WNIOSKI.md)

## More projects

- [**WPFLLM** · Check a quote against its source in the offline reader](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/README.md#try-the-reader-in-a-browser)
- [**RAG Admin Panel** · Find the passage behind a search result and check its source range](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/README.md#try-the-splitter-without-a-server-account)
- [**Blob Chat Storage** · Resume an upload after a page refresh or an API restart](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/README.md#run-the-browser-demo)
- [**.NET compiler report** · Compare the Windows and Ubuntu tables and read their limits](https://github.com/DamianTarnowski/runtime-async-span-repro/blob/26a82a80dcc5c7834b8e073fe342326bf73d4f6a/docs/reading-results.md)

[Seven questions, with answers and instructions](GUIDE.md)
