# Eight questions you can try

[Profile](README.md) · [Po polsku](GUIDE.pl.md) · **[Open the interactive examples](https://app.aidamian.uk/portfolio/#en/skis)**

Make a prediction, change one setting and see what happens. All eight examples run in your browser without an account. [Data and checks](checks/README.md) explains which results are recorded and which ones are calculated as you go.

**To reproduce a result from source**, follow the project link to the exact revision and download the ZIP from **Code**. Commands start in the extracted project root. For the .NET examples use the .NET 11 SDK. The tokenizer also needs Rust and a C/C++ compiler. The full rental catalog uses a disposable PostgreSQL database. The sample commands require no paid model calls.

## 1. Can three pairs of skis serve five people?

**[Move the return](https://app.aidamian.uk/portfolio/#en/skis)** · [RentSpot](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/CASE_STUDY.md) · [Try the offline file](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/availability.html)

Two skiers return their skis at noon. Two others start then. Joanna needs a pair from 09:00 to 16:00. What if one of the morning rentals ends at 12:15?

<details>
<summary>Check the overlap</summary>

**Joanna can start at 12:15.** With both returns at noon one pair is always free. The delay uses the last available pair from 12:00 to 12:15. Try moving the pickup to the first free slot and keep the return at 16:00.

[Add a second clash with a cart hold](https://app.aidamian.uk/portfolio/#en/skis?drop=13&hold=1) · [Check all 850 cases](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs)

</details>

## 2. Which gate is open after 22:00?

**[Try the 256 B limit](https://app.aidamian.uk/portfolio/#en/reader?size=0)** · [WPFLLM](https://github.com/DamianTarnowski/WPFLLM/tree/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207) · [Observatory file](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/docs/observatory.html)

With the query `gat`, what changes when the evidence limit increases from **256** to **320 bytes**?

<details>
<summary>Check the passage</summary>

At 256 bytes you get a shuttle notice. It tells you where to catch a bus. At 320 bytes the handbook fits. It directs you to the **east gate**. At 420 bytes the next instruction fits too. Ring the brass bell twice.

![The observatory reader with a source range highlighted in the handbook.](https://raw.githubusercontent.com/DamianTarnowski/WPFLLM/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/docs/assets/observatory.png)

The browser replays ten results from two SQLite libraries. Expand **How it works** to compare a quote with the recorded source. For the standalone version, use **Download raw file** on the observatory file above and open it offline.

[Run the underlying C# example](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/docs/PASSAGES.md)

</details>

## 3. Can two second places beat a first?

**[Change a rank](https://app.aidamian.uk/portfolio/#en/ranking)** · [LLM Memory](https://github.com/DamianTarnowski/llm-memory/tree/d62a0e9c7637cb15343e9245ca74f95006b683ad)

A skier needs the collection desk. Two searches put the right note second. Each puts a different document first. Neither of those winners appears in the other list. With equal weights, which note wins?

<details>
<summary>Combine the rankings</summary>

The collection desk wins. In this example a result adds `1 / (60 + rank)` to its score in each list. The desk earns `2 / 62`. Each one-time winner earns `1 / 61`.

![Collection desk wins with two contributions of about 0.01613 each. The two other notes have about 0.01639 each in total.](https://raw.githubusercontent.com/DamianTarnowski/llm-memory/d62a0e9c7637cb15343e9245ca74f95006b683ad/docs/images/ranking-lab.png)

From the project root, run `cd src/Memory.Web` and then `dotnet run -c Release -lp ranking`. Open `http://127.0.0.1:51185/ranking` and choose **Show the tie**. The desk moves to position 62 in both lists. Now `2 / (60 + 62) = 1 / 61`. All three tie. Move the desk to rank 63 on both lists. The map and the terms now share first place.

[Calculation and controls](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/docs/RANKING.md) · [Shared scoring code](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/src/Memory.Domain/SearchFusion.cs)

</details>

## 4. How much text is new in the second passage?

**[Select a passage](https://app.aidamian.uk/portfolio/#en/passages)** · [RAG Admin Panel](https://github.com/DamianTarnowski/RAGAdminPanel/tree/1cf817d66eaba9d454408486f391a7a0a355614a)

Choose **Passage 2** with an overlap limit of 36.

The range starts at 153 and ends just before 312. The first 36 UTF-16 units are shared with the previous passage.

<details>
<summary>Check the boundaries</summary>

The passage contains **123 new units**. Its length is `312 − 153 = 159`, including 36 repeated units.

To inspect your own text, run `dotnet run --project tools/FragmentLab --launch-profile demo` and open `http://localhost:51842/?lang=en`. Export the ranges as JSON. Try reconstructing the file by leaving out the overlap at the start of each passage.

![The English splitter shows the overlapping and new sections of a passage.](https://raw.githubusercontent.com/DamianTarnowski/RAGAdminPanel/1cf817d66eaba9d454408486f391a7a0a355614a/docs/images/passages.png)

[Splitter](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/src/RAGAdminPanel.Fragments/PassageSplitter.cs) · [Reconstruction test](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/tests/browser/passages.cjs) · [Retrieval example](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/eval/examples/retrieval.json) · [Local setup](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/docs/START.md) · [Trace the graph](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/docs/GRAPH.md)

</details>

## 5. Can a job reserve 35 cents?

**[Compare the timings](https://app.aidamian.uk/portfolio/#en/budget)** · [Ziarno](https://github.com/DamianTarnowski/ziarno-net/tree/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170)

The daily limit is one dollar. A summary has cost 20 cents. An export has reserved 60 cents for five minutes. Try the same 35-cent request for a caption after four minutes and after exactly five minutes.

<details>
<summary>Compare the two timelines</summary>

After four minutes just 20 cents remain available. After five minutes the reservation expires, so the new request fits. The export later reports an actual cost of 40 cents. If the caption request was accepted, it costs 25 cents. A duplicate receipt adds nothing.

From the repository root, run `cd samples/Budget`. Try `dotnet run -- 4`, then `dotnet run -- 5`. The two independent runs end at **60 cents** (`20 + 40`) and **85 cents** (`20 + 25 + 40`) respectively. The example uses a local clock and illustrative charges.

[Ledger walkthrough](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/Budget/README.md) · [Tests](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/tests/Ziarno.Tests/BudgetTests.cs)

</details>

## 6. How much of a file arrived?

**[Confirm a part](https://app.aidamian.uk/portfolio/#en/transfer)** · [Blob Chat Storage](https://github.com/DamianTarnowski/BlobChatStorage/tree/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf)

The file `abcdefg` travels in three parts, numbered from zero. The server acknowledges `g`, then `abc`, then `g` again. What should the progress indicator say?

<details>
<summary>Count the bytes</summary>

**Four of seven bytes**, or 57.1%. The third acknowledgement repeats the first. Only part 1, `def`, is missing. Even after all the parts arrive, the client still needs confirmation that the server assembled the file.

Try `dotnet run --project BlobChatStorage.ConsoleTest -- --json 7 3 2 0 2` from the repository root. This command runs the progress calculator locally without starting the API. In the Android UI, select parts **3** and **1** to see the same state. The buttons count from one.

[Calculator](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/src/BlobChatStorage.Core/Models/TransferPlan.cs) · [Upload demo](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/README.md#run-the-browser-demo) · [Local setup](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/docs/LOCAL_SETUP.md) · [Android calculator](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/docs/ANDROID.md)

</details>

## 7. Do the Polish letters survive decoding?

**[Pick a token](https://app.aidamian.uk/portfolio/#en/tokens)** · [LLMClient](https://github.com/DamianTarnowski/LLMClient/tree/1d7560ea13bb48f501b15871787099c4992d4965)

The C# client passes “Łódź i Gdańsk” to the native tokenizer. With the bundled vocabulary, how many IDs come back if both sequence markers are included?

<details>
<summary>Follow the round trip</summary>

The result is five IDs, `0, 240963, 17, 124894, 2`. One interface uses the default tokenizer. The other looks it up by name. Both decode these IDs back to the original string. The numbers depend on the vocabulary.

The desktop check uses .NET 11, Rust and a C/C++ compiler. In the Android app, open **Token lab** and select **Next example** twice.

[Desktop check](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/README.md#desktop-check) · [Android build](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/ANDROID.md) · [C# caller](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/tools/Tokenizer.Check/Program.cs) · [Rust exports](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/src/ffi.rs) · [Compare two offline replies](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/LOCAL_TRIAL.md)

</details>

## 8. What does a weekend rental cost?

**[Change the return](https://app.aidamian.uk/portfolio/#en/bikes)** · [RentSpot](https://github.com/DamianTarnowski/SportRental/tree/4ba7606feaf0b356b644929d612da8180ea3267c)

In the sample catalog, pick a bike up at 09:00 on Saturday and return it at 17:00 on Sunday. The city bike in Gdynia costs 75 zł per day. The mountain bike in Zakopane costs 145 zł per day. How much should each map pin show?

<details>
<summary>Compare the pickup points</summary>

The daily tariff covers two billable days. The map shows **150 zł in Gdynia** (`2 × 75`) and **290 zł in Zakopane** (`2 × 145`), before any deposit. Follow a pin to its offer. The pickup and return times stay the same.

![Two Polish pickup points and their prices on a local map.](https://raw.githubusercontent.com/DamianTarnowski/SportRental/4ba7606feaf0b356b644929d612da8180ea3267c/docs/screenshots/04-map-locations-light.png)

The full catalog needs the .NET 11 SDK and a disposable PostgreSQL database. The browser comparison uses the sample rental rates, with no deposits or seasonal discounts.

[Local catalog guide in Polish](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/QUICKSTART.md) · [Ski example HTML](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/availability.html) · [Map query](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin/Api/Endpoints.CatalogMap.cs) · [Search times](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/doc/measurements/catalog-search.json)

</details>

## Read the experiments

- [Ślad · When should an answer change?](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md)
- [Zakwas · Which model improved, the teacher or the student?](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/docs/reader-guide.md)
- [.NET compiler report · How to read the Windows and Ubuntu tables](https://github.com/DamianTarnowski/runtime-async-span-repro/blob/26a82a80dcc5c7834b8e073fe342326bf73d4f6a/docs/reading-results.md)

[Back to my profile](README.md)
