# Damian Tarnowski

**CTO & co-founder at SynapsisAI · .NET architect**

I started writing software at eleven. Today I build .NET applications and the infrastructure that connects them to language models. In my home lab I study what happens when a model has to change its mind.

[Po polsku](README.pl.md) · [AI infrastructure](#ai-infrastructure) · [Experiments](#home-lab) · [More projects](#more-projects)

## [RentSpot · Can three pairs of skis serve five people?](https://github.com/DamianTarnowski/SportRental/tree/d718a260d6cf8abe4502283699ad9008ddacd465)

A shop has three pairs. Two skiers hand theirs back at noon, just as two others pick theirs up. A fifth needs a pair from 09:00 to 16:00.

[![Two pairs are rented from 09:00 to 12:00 and two from 12:00 to 16:00. One of the three pairs stays free for all seven hours.](assets/availability-en.svg)](https://github.com/DamianTarnowski/SportRental/blob/d718a260d6cf8abe4502283699ad9008ddacd465/CASE_STUDY.md)

**Yes.** The first four skiers use at most two pairs at once. RentSpot counts returns before pickups at noon. That leaves the third pair free for all seven hours. The PostgreSQL tests check my Blazor application’s result against a minute-by-minute count.

[Watch the 23-second booking](https://github.com/DamianTarnowski/SportRental/blob/d718a260d6cf8abe4502283699ad9008ddacd465/docs/SHOWCASE.md#rezerwacja-na-telefonie) · [Read the algorithm](https://github.com/DamianTarnowski/SportRental/blob/d718a260d6cf8abe4502283699ad9008ddacd465/SportRental.Admin/Services/Guards/InventoryAvailability.cs) · [See the PostgreSQL tests](https://github.com/DamianTarnowski/SportRental/blob/d718a260d6cf8abe4502283699ad9008ddacd465/SportRental.Admin.Tests/Integration/InventoryAvailabilityPostgresTests.cs)

## AI infrastructure

### [Ziarno](https://github.com/DamianTarnowski/ziarno-net)

An application asks for a task, such as reading an invoice. Configuration selects the model, fallback and spending limit. The application still uses `IChatClient`.

[Follow a request](https://github.com/DamianTarnowski/ziarno-net/blob/main/samples/Quickstart/Program.cs) · [See the budget rules](https://github.com/DamianTarnowski/ziarno-net/blob/main/docs/budgets.md) · [Inspect the tool example](https://github.com/DamianTarnowski/ziarno-net/blob/main/samples/SafeTools/Program.cs)

### [LLM Memory](https://github.com/DamianTarnowski/llm-memory)

Several assistants can share a history through MCP. A search can draw on text, embeddings and graph connections. You can check the ranking examples by hand.

[Read the ranking code](https://github.com/DamianTarnowski/llm-memory/blob/master/src/Memory.Pipeline/Search/RrfFuser.cs) · [Check the examples](https://github.com/DamianTarnowski/llm-memory/blob/master/tests/Memory.Pipeline.Tests/RrfFuserTests.cs)

## Home lab

I set the research rules. Coding agents run and document the experiments. We publish the question and decision rules before each experiment. The reports include negative results.

### [Ślad · Whose dentist changed?](https://github.com/DamianTarnowski/slad)

When I tell an assistant I switched dentists, its answer should change. If *Mark* switched, the answer about me should stay the same. In the first test, models often used Mark’s new dentist for me too. Practising similar messages helped in a follow-up with Qwen2.5-1.5B-Instruct.

[The three-message test](https://github.com/DamianTarnowski/slad/blob/main/cards/E07-update-and-protect.md) · [First results](https://github.com/DamianTarnowski/slad/tree/main/results/E07) · [Follow-up](https://github.com/DamianTarnowski/slad/tree/main/results/E11)

### [Zakwas · Can a model become a better teacher?](https://github.com/DamianTarnowski/zakwas)

In one experiment, Qwen2.5-Coder-1.5B-Instruct went from 63.1% to 79.0% on familiar C# task templates after training on its own solutions that passed hidden tests. Using unchecked attempts gave 59.5%. Could that improved model teach a fresh student? On unfamiliar task types, a separate comparison found no clear advantage over the original teacher.

[Read the study and its limits](https://github.com/DamianTarnowski/zakwas/blob/main/REPORT.md) · [Original notes in Polish](https://github.com/DamianTarnowski/zakwas/blob/main/WNIOSKI.md)

## More projects

- [**Runtime async study** · a small C# compiler case, its version matrix and the limits of the observation](https://github.com/DamianTarnowski/runtime-async-span-repro)
- [**WPFLLM** · a Windows chat client with local document search](https://github.com/DamianTarnowski/WPFLLM)
- [**LLMClient** · a .NET MAUI client with conversation memory and a Rust tokenizer](https://github.com/DamianTarnowski/LLMClient)
- [**RAGAdminPanel** · document ingestion, vector search and chat in Blazor](https://github.com/DamianTarnowski/RAGAdminPanel)
- [**BlobChatStorage** · resumable uploads and image processing for chat attachments](https://github.com/DamianTarnowski/BlobChatStorage)
