# Reproduce the examples

[Open the examples](https://app.aidamian.uk/portfolio/#en/skis) · [Read the answers](../GUIDE.md) · [Po polsku](../GUIDE.pl.md)

The [browser page](../lab/index.html) is a static companion to seven projects. Each example uses a small calculation or replays recorded results. The controls work on fixed, public samples. They never create reservations, send files, load a model or submit text to a service.

The URL fragment contains the language, example and changed settings. For example, [a ski return at 12:15](https://app.aidamian.uk/portfolio/#en/skis?drop=13) uses slot 13, counted in quarter hours from 09:00. **Copy link** preserves the current settings. **Reset** restores that example’s defaults.

## Where the numbers come from

| Example | What changes in the browser | Independent check |
| --- | --- | --- |
| [Ski availability](https://app.aidamian.uk/portfolio/#en/skis) | A table records occupied pairs in 28 quarter hours for 17 return times, with and without a cart hold. Joanna adds one pair from pickup until 16:00. | The [catalog test](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/SportRental.Admin.Tests/Integration/SkiAvailabilityExampleTests.cs) checks all 850 plans. The local test here also counts half-open intervals independently. |
| [Night at the dome](https://app.aidamian.uk/portfolio/#en/reader) | Ten [recorded SQLite results](https://github.com/DamianTarnowski/WPFLLM/blob/36aef9779e8344387d90aa3167f8d716d8ef9cf0/docs/observatory.html) cover five byte limits and two languages. Each excerpt is sliced from its recorded document. | Repeat the [source reader exercise](https://github.com/DamianTarnowski/WPFLLM/blob/36aef9779e8344387d90aa3167f8d716d8ef9cf0/docs/PASSAGES.md). Source descriptions count toward the packet size. The two languages have different inputs. |
| [Search rankings](https://app.aidamian.uk/portfolio/#en/ranking) | A note in both lists earns two contributions. Each is the weight divided by 60 plus its rank. The example changes one shared rank and the full-text weight. | Compare with the [three-note example](https://github.com/DamianTarnowski/llm-memory/blob/ed2d43b25e19dde655b41e2bb9426b4334b850e2/docs/RANKING.md). Exact integer comparisons preserve the tie at rank 62. |
| [Passage boundaries](https://app.aidamian.uk/portfolio/#en/passages) | The page selects recorded UTF-16 ranges for both [river texts](https://github.com/DamianTarnowski/RAGAdminPanel/blob/9f235f278ac3007ad90fb086e773f883bea40948/tools/FragmentLab/Samples.cs). The overlap shown is the actual repeated length. | Export JSON from [FragmentLab](https://github.com/DamianTarnowski/RAGAdminPanel/blob/9f235f278ac3007ad90fb086e773f883bea40948/tools/FragmentLab/App.razor.cs) in sentence mode, maximum 216, overlap 0 through 108 in steps of 12. All 20 layouts rebuild their source. |
| [A late receipt](https://app.aidamian.uk/portfolio/#en/budget) | Two timelines show a 35-cent request before or at the expiry of a five-minute hold. Repeating the same receipt leaves the total unchanged. | Run the [Budget example](https://github.com/DamianTarnowski/ziarno-net/blob/179acbb98e3b190fcdbcd1f48b27f72594155012/samples/Budget/README.md) for minutes 4 and 5. Compare the final 60¢ and 85¢. |
| [Resumable uploads](https://app.aidamian.uk/portfolio/#en/transfer) | An acknowledgement sets one bit per part. The three parts contain 3, 3 and 1 bytes. Duplicate receipts do not add bytes. | Check the [transfer calculation](https://github.com/DamianTarnowski/BlobChatStorage/blob/50d57155f26b09070a2a32822c3d3b26efe4ba34/src/BlobChatStorage.Core/Models/TransferPlan.cs). The test explores every receipt sequence up to seven events. |
| [Polish tokens](https://app.aidamian.uk/portfolio/#en/tokens) | Four saved tokenizations include IDs, token pieces, decoded text and UTF-16 ranges. The first and last tokens have no source characters. | See the [C# checks](https://github.com/DamianTarnowski/LLMClient/blob/2f2561a6c49726c44b3ae81495e9992744ac2007/tools/Tokenizer.Check/Program.cs) and [Rust conversion](https://github.com/DamianTarnowski/LLMClient/blob/2f2561a6c49726c44b3ae81495e9992744ac2007/TokenizerRust/src/ffi.rs). The snapshot used Tokenizers 0.21.4 with the project’s vocabulary. |
| [Weekend prices](https://app.aidamian.uk/portfolio/#en/bikes) | A fixed Saturday pickup and a variable return give one or two billable days for two sample bikes. | Compare the [local time calculation](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/SportRental.Shared/Time/PolishRentalTime.cs) with the [sample catalog](https://github.com/DamianTarnowski/SportRental/blob/877bc3bbd7a1ff97a0d3b5607425d20d04c234f4/docs/QUICKSTART.md#dwa-rowery-jeden-weekend). The example excludes deposits, seasonal pricing and clock changes. |

The recordings are in [samples.js](../lab/samples.js). The calculations are in [logic.js](../lab/logic.js). The checks here cover the examples. Each full application has its own test suite.

## Run locally

Use Node.js 24 and Python 3 for the commands below. From the repository root, run the dependency-free checks and start a local static server.

```sh
node --test checks/examples.test.cjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory lab
```

Open [the English page](http://127.0.0.1:8000/#en/skis) or [the Polish page](http://127.0.0.1:8000/#pl/skis). To test interactions, use a second terminal in the same folder.

```sh
npm install --no-save --package-lock=false playwright@1.61.1 @axe-core/playwright@4.12.1
npx playwright install chromium firefox webkit
node checks/browser.cjs
```

The [browser checks](browser.cjs) exercise both languages, light and dark themes, keyboard controls, reset, navigation and shared settings in Chromium, Firefox and WebKit. Chromium also runs automated axe checks with the explanations expanded. These checks cover specific states and cannot establish full accessibility. The tests read the page from loopback by default. The copy button always produces the public URL.

[posters.cjs](posters.cjs) renders both profile illustrations and the social preview using the artwork in [art.js](../lab/art.js). The typeface is Outfit, distributed with its [SIL Open Font License](../lab/OFL.txt).
