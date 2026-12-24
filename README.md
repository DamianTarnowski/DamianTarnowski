# Damian Tarnowski

**CTO & Co-founder at SynapsisAI · .NET Architect · AI Systems & Experimental Research**

I've been writing software since I was 11. Today I build production .NET systems, AI infrastructure, and preregistered home-lab experiments exploring how language models learn, remember, and fail.

My open-source projects use Polish names tied to what they do — *Ziarno* (grain), *Zakwas* (sourdough starter), *Ślad* (memory trace) — with English documentation, reproducible measurements, and negative results published alongside positive ones.

## Featured Projects

### AI Infrastructure & Libraries

| Project | Description | Stack |
|---|---|---|
| **[Ziarno (`ziarno-net`)](https://github.com/DamianTarnowski/ziarno-net)** | Predictable .NET layer over `Microsoft.Extensions.AI`: raw HTTP providers (OpenAI, Azure, Anthropic, Google, Ollama), Native AOT source-generated tools, failover, budgets, and prompt-injection guardrails. | `.NET 10/11` · `Native AOT` · `Roslyn` · `Apache-2.0` |
| **[LLM Memory (`llm-memory`)](https://github.com/DamianTarnowski/llm-memory)** | Persistent, cross-model memory MCP server with hybrid retrieval (vector + BM25 + graph PPR + LLM rerank), bi-temporal supersession, and multi-tenant RLS. | `.NET 10` · `MCP` · `PostgreSQL` · `pgvector` · `Apache AGE` |

### Production .NET Systems & Runtime Internals

| Project | Description | Stack |
|---|---|---|
| **[SportRental (`RentSpot`)](https://github.com/DamianTarnowski/SportRental)** | Production multi-tenant SaaS & marketplace for sport equipment rentals with OWASP ASVS L2 security, Stripe Connect / BLIK / P24, KSeF FA(3), and Ziarno AI. | `.NET 11` · `Unified Blazor` · `PostgreSQL 17` |
| **[Runtime Async `Span<T>` Repro](https://github.com/DamianTarnowski/runtime-async-span-repro)** | Minimal reproduction, compiler matrix, and safety check showing `.NET 11` `runtime-async` accepting `Span<T>` across `await` and silently returning wrong results. | `.NET 11` · `C#` · `Roslyn` · `MIT` |

### Experimental AI Research (Home Lab)

| Study | Question & Key Finding | Methodology |
|---|---|---|
| **[Ślad (`slad`)](https://github.com/DamianTarnowski/slad)** | *LoRA memory traces vs. user corrections across 5 Qwen 2.5 sizes (60 trainings):* models do accept corrections, but stored user facts are easily overwritten by similar news about another person. | Preregistered · `MLX` · Raw results · `MIT` |
| **[Zakwas (`zakwas`)](https://github.com/DamianTarnowski/zakwas)** | *Does verified self-training turn a small code model into a better teacher?* Boosts reliability on familiar tasks (+15.9 pts), with near-zero transfer to held-out task types. | Preregistered · Negative results · `MIT` |

## Other Public Projects

- **[WPFLLM](https://github.com/DamianTarnowski/WPFLLM)** — Modern `.NET 10` WPF desktop AI assistant with RAG, document analysis, and offline-first security (Microsoft Store).
- **[LLMClient](https://github.com/DamianTarnowski/LLMClient)** — Cross-platform `.NET MAUI` AI chat client with SQLCipher encryption and a custom Rust tokenizer.
- **[RAGAdminPanel](https://github.com/DamianTarnowski/RAGAdminPanel)** — `.NET 9` + Semantic Kernel RAG system over PostgreSQL 17 + `pgvector` with HNSW tuning and streaming chat.
- **[BlobChatStorage](https://github.com/DamianTarnowski/BlobChatStorage)** — `.NET 9` blob storage service for chat apps with resumable chunked uploads, WebP thumbnails, and SignalR.

## Core Focus

- **Platform:** `.NET 10/11`, `C#`, Native AOT, Roslyn Source Generators, Blazor, PostgreSQL (`pgvector`, RLS)
- **AI Engineering:** `Microsoft.Extensions.AI`, MCP, tool safety & prompt-injection defense, cost/budget accounting, empirical evaluation
- **Research Discipline:** Preregistered experiments, strong simple baselines, raw reproducible artifacts, and honest negative results
