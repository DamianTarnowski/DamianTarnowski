# Seven questions you can check

[Profile](README.md) · [Po polsku](GUIDE.pl.md)

Pick a question and predict the result. Open the answer to see the reasoning and the code behind it. Each project link points to a specific revision so the examples stay reproducible.

The first example runs from a single HTML file. For the others, open the linked project. Choose **Download ZIP** from the **Code** menu and extract the archive. Start in the project root. Examples 2–7 use the .NET 11 SDK. For question 6 you’ll also need Rust and a C/C++ compiler. For question 7 you’ll need a disposable PostgreSQL database. None of these exercises sends a prompt to a paid model. Building from source for the first time may download packages.

## 1. Which gate is open after 22:00?

[WPFLLM](https://github.com/DamianTarnowski/WPFLLM/tree/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207) · [Observatory file](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/docs/observatory.html)

Open the observatory file on GitHub, choose **Download raw file** and open it in a browser. Select **EN** and set the limit to **256 bytes**. The query `gat` matches the beginning of “gate”. What changes when you raise the evidence limit from 256 to 320 bytes?

<details>
<summary>Check the passage</summary>

At 256 bytes you get a shuttle notice. It tells you where to catch a bus. At 320 bytes the handbook fits. It directs you to the **east gate**. At 420 bytes the next instruction fits too. Ring the brass bell twice.

![The observatory reader with a source range highlighted in the handbook.](https://raw.githubusercontent.com/DamianTarnowski/WPFLLM/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/docs/assets/observatory.png)

The page replays ten recorded search results from two small SQLite libraries. Use **Compare with source** to check the selected quote.

[Run the underlying C# example](https://github.com/DamianTarnowski/WPFLLM/blob/53e4b4a24fb7289e1cf9bc23e6dac0c9b4a65207/docs/PASSAGES.md)

</details>

## 2. Can two second places beat a first?

[LLM Memory](https://github.com/DamianTarnowski/llm-memory/tree/d62a0e9c7637cb15343e9245ca74f95006b683ad)

A skier needs the collection desk. Two searches put the right note second. Each puts a different document first. Neither of those winners appears in the other list. With equal weights, which note wins?

<details>
<summary>Combine the rankings</summary>

The collection desk wins. In this example a result adds `1 / (60 + rank)` to its score in each list. The desk earns `2 / 62`. Each one-time winner earns `1 / 61`.

![Collection desk wins with two contributions of about 0.01613 each. The two other notes have about 0.01639 each in total.](https://raw.githubusercontent.com/DamianTarnowski/llm-memory/d62a0e9c7637cb15343e9245ca74f95006b683ad/docs/images/ranking-lab.png)

From the project root, run `cd src/Memory.Web` and then `dotnet run -c Release -lp ranking`. Open the local lab and choose **Show the tie**. The desk moves to position 62 in both lists. Now `2 / (60 + 62) = 1 / 61`. All three tie. Move the desk to rank 63 on both lists. The map and the terms now share first place.

[Open the local lab](http://127.0.0.1:51185/ranking) · [Calculation and controls](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/docs/RANKING.md) · [Shared scoring code](https://github.com/DamianTarnowski/llm-memory/blob/d62a0e9c7637cb15343e9245ca74f95006b683ad/src/Memory.Domain/SearchFusion.cs)

</details>

## 3. How much text is new in the second passage?

[RAG Admin Panel](https://github.com/DamianTarnowski/RAGAdminPanel/tree/1cf817d66eaba9d454408486f391a7a0a355614a)

Start `dotnet run --project tools/FragmentLab --launch-profile demo` in the project root. Once the app is running, open the sample below and select **Passage 2**.

[Open the English sample](http://localhost:51842/?lang=en)

The range starts at 153 and ends just before 312. The first 36 UTF-16 units are shared with the previous passage.

<details>
<summary>Check the boundaries</summary>

The passage contains **123 new units**. Its length is `312 − 153 = 159`, including 36 repeated units. Download the JSON and try rebuilding the source by omitting the overlap at the start of each passage.

![The English splitter shows the overlapping and new sections of a passage.](https://raw.githubusercontent.com/DamianTarnowski/RAGAdminPanel/1cf817d66eaba9d454408486f391a7a0a355614a/docs/images/passages.png)

[Splitter](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/src/RAGAdminPanel.Fragments/PassageSplitter.cs) · [Reconstruction test](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/tests/browser/passages.cjs) · [Retrieval example](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/eval/examples/retrieval.json) · [Local setup](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/docs/START.md) · [Trace the graph](https://github.com/DamianTarnowski/RAGAdminPanel/blob/1cf817d66eaba9d454408486f391a7a0a355614a/docs/GRAPH.md)

</details>

## 4. Can a job reserve 35 cents?

[Ziarno](https://github.com/DamianTarnowski/ziarno-net/tree/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170)

The daily limit is one dollar. A summary has cost 20 cents. An export has reserved 60 cents for five minutes. Try the same 35-cent request for a caption after four minutes and after exactly five minutes.

<details>
<summary>Compare the two timelines</summary>

After four minutes just 20 cents remain available. After five minutes the reservation expires, so the new request fits. The export later reports an actual cost of 40 cents. If the caption request was accepted, it costs 25 cents. A duplicate receipt adds nothing.

From the repository root, run `cd samples/Budget`. Try `dotnet run -- 4`, then `dotnet run -- 5`. The two independent runs end at **60 cents** (`20 + 40`) and **85 cents** (`20 + 25 + 40`) respectively. The example uses a local clock and illustrative charges.

[Ledger walkthrough](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/samples/Budget/README.md) · [Tests](https://github.com/DamianTarnowski/ziarno-net/blob/5d5ee1690b28379b907cbd1cf7b1579bc3d5a170/tests/Ziarno.Tests/BudgetTests.cs)

</details>

## 5. How much of a file arrived?

[Blob Chat Storage](https://github.com/DamianTarnowski/BlobChatStorage/tree/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf)

The file `abcdefg` travels in three parts, numbered from zero. The server acknowledges `g`, then `abc`, then `g` again. What should the progress indicator say?

<details>
<summary>Count the bytes</summary>

**Four of seven bytes**, or 57.1%. The third acknowledgement repeats the first. Only part 1, `def`, is missing. Even after all the parts arrive, the client still needs confirmation that the server assembled the file.

Try `dotnet run --project BlobChatStorage.ConsoleTest -- --json 7 3 2 0 2` from the repository root. This command runs the progress calculator locally without starting the API. In the Android UI, select parts **3** and **1** to see the same state. The buttons count from one.

[Calculator](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/src/BlobChatStorage.Core/Models/TransferPlan.cs) · [Upload demo](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/README.md#run-the-browser-demo) · [Local setup](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/docs/LOCAL_SETUP.md) · [Android calculator](https://github.com/DamianTarnowski/BlobChatStorage/blob/1a65ee677ce606e4d4cdf4c324c7ae2ad193c8bf/docs/ANDROID.md)

</details>

## 6. Do the Polish letters survive decoding?

[LLMClient](https://github.com/DamianTarnowski/LLMClient/tree/1d7560ea13bb48f501b15871787099c4992d4965)

The C# client passes “Łódź i Gdańsk” to the native tokenizer. With the bundled vocabulary, how many IDs come back if both sequence markers are included?

<details>
<summary>Follow the round trip</summary>

The result is five IDs, `0, 240963, 17, 124894, 2`. One interface uses the default tokenizer. The other looks it up by name. Both decode these IDs back to the original string. The numbers depend on the vocabulary.

The desktop check uses .NET 11, Rust and a C/C++ compiler. In the Android app, open **Token lab** and select **Next example** twice.

[Desktop check](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/README.md#desktop-check) · [Android build](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/ANDROID.md) · [C# caller](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/tools/Tokenizer.Check/Program.cs) · [Rust exports](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/TokenizerRust/src/ffi.rs) · [Compare two offline replies](https://github.com/DamianTarnowski/LLMClient/blob/1d7560ea13bb48f501b15871787099c4992d4965/docs/LOCAL_TRIAL.md)

</details>

## 7. What does a weekend rental cost?

[RentSpot](https://github.com/DamianTarnowski/SportRental/tree/4ba7606feaf0b356b644929d612da8180ea3267c)

In the sample catalog, pick a bike up at 09:00 on Saturday and return it at 17:00 on Sunday. The city bike in Gdynia costs 75 zł per day. The mountain bike in Zakopane costs 145 zł per day. How much should each map pin show?

<details>
<summary>Compare the pickup points</summary>

The daily tariff covers two billable days. The map shows **150 zł in Gdynia** (`2 × 75`) and **290 zł in Zakopane** (`2 × 145`), before any deposit. Follow a pin to its offer. The pickup and return times stay the same.

![Two Polish pickup points and their prices on a local map.](https://raw.githubusercontent.com/DamianTarnowski/SportRental/4ba7606feaf0b356b644929d612da8180ea3267c/docs/screenshots/04-map-locations-light.png)

The application needs .NET 11 and an empty PostgreSQL test database. For an exercise without a database, open the ski example on GitHub and choose **Download raw file**. Open the saved file in a browser, choose **EN** and try a 12:15 return.

[Local catalog guide in Polish](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/QUICKSTART.md) · [Ski example HTML](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/docs/availability.html) · [Map query](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/SportRental.Admin/Api/Endpoints.CatalogMap.cs) · [Search times](https://github.com/DamianTarnowski/SportRental/blob/4ba7606feaf0b356b644929d612da8180ea3267c/doc/measurements/catalog-search.json)

</details>

## Read the experiments

- [Ślad · When should an answer change?](https://github.com/DamianTarnowski/slad/blob/41c865964dac3581c7e137394fff0750fa4b7c45/docs/reader-guide.md)
- [Zakwas · Which model improved, the teacher or the student?](https://github.com/DamianTarnowski/zakwas/blob/ab6e351024fef8ef86fc5d406ad5fb844693d947/docs/reader-guide.md)
- [.NET compiler report · How to read the Windows and Ubuntu tables](https://github.com/DamianTarnowski/runtime-async-span-repro/blob/26a82a80dcc5c7834b8e073fe342326bf73d4f6a/docs/reading-results.md)

[Back to my profile](README.md)
