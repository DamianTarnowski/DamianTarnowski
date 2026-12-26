'use strict'
// Source revisions and reproduction steps are in ../checks/README.md.
const samples = {
  "occupancy": [
    {
      "returnSlot": 4,
      "regular": "2222111111112222222222222222",
      "withHold": "2222112222112222222222222222"
    },
    {
      "returnSlot": 5,
      "regular": "2222211111112222222222222222",
      "withHold": "2222212222112222222222222222"
    },
    {
      "returnSlot": 6,
      "regular": "2222221111112222222222222222",
      "withHold": "2222222222112222222222222222"
    },
    {
      "returnSlot": 7,
      "regular": "2222222111112222222222222222",
      "withHold": "2222223222112222222222222222"
    },
    {
      "returnSlot": 8,
      "regular": "2222222211112222222222222222",
      "withHold": "2222223322112222222222222222"
    },
    {
      "returnSlot": 9,
      "regular": "2222222221112222222222222222",
      "withHold": "2222223332112222222222222222"
    },
    {
      "returnSlot": 10,
      "regular": "2222222222112222222222222222",
      "withHold": "2222223333112222222222222222"
    },
    {
      "returnSlot": 11,
      "regular": "2222222222212222222222222222",
      "withHold": "2222223333212222222222222222"
    },
    {
      "returnSlot": 12,
      "regular": "2222222222222222222222222222",
      "withHold": "2222223333222222222222222222"
    },
    {
      "returnSlot": 13,
      "regular": "2222222222223222222222222222",
      "withHold": "2222223333223222222222222222"
    },
    {
      "returnSlot": 14,
      "regular": "2222222222223322222222222222",
      "withHold": "2222223333223322222222222222"
    },
    {
      "returnSlot": 15,
      "regular": "2222222222223332222222222222",
      "withHold": "2222223333223332222222222222"
    },
    {
      "returnSlot": 16,
      "regular": "2222222222223333222222222222",
      "withHold": "2222223333223333222222222222"
    },
    {
      "returnSlot": 17,
      "regular": "2222222222223333322222222222",
      "withHold": "2222223333223333322222222222"
    },
    {
      "returnSlot": 18,
      "regular": "2222222222223333332222222222",
      "withHold": "2222223333223333332222222222"
    },
    {
      "returnSlot": 19,
      "regular": "2222222222223333333222222222",
      "withHold": "2222223333223333333222222222"
    },
    {
      "returnSlot": 20,
      "regular": "2222222222223333333322222222",
      "withHold": "2222223333223333333322222222"
    }
  ],
  "reader": {
    "en": {
      "language": "en",
      "query": "gat",
      "sources": [
        {
          "name": "Shuttle timetable.txt",
          "content": "RIDGE OBSERVATORY  /  SHUTTLE TIMETABLE\n\nThe shuttle leaves the village square at 18:30 and 21:45. Allow fifteen minutes for the climb.\nNight arrivals should book the last return shuttle at reception before the tour begins.\nThe final service back to the village leaves the east gate at 01:15."
        },
        {
          "name": "Observatory handbook.md",
          "content": "RIDGE OBSERVATORY  /  VISITOR HANDBOOK\n\nThe visitor centre opens at 18:00. Pick up a red torch and a printed map at reception before walking up to the dome.\nKeep the path beside the lower telescope clear for the instrument team. Parking is available below the stone steps.\n\nNight arrivals after 22:00 must use the east gate. The main gate closes at 22:00.\nRing the brass bell twice and wait for the guide before crossing the courtyard.\n\nThe east path is step-free. Visitors returning to the shuttle should leave by the same gate.\nPlease switch off white lights once the first observing session begins."
        }
      ],
      "runs": [
        {
          "limit": 256,
          "bytes": 247,
          "omitted": 1,
          "status": "ok",
          "items": [
            {
              "source": 0,
              "start": 224,
              "end": 292
            }
          ]
        },
        {
          "limit": 320,
          "bytes": 262,
          "omitted": 1,
          "status": "ok",
          "items": [
            {
              "source": 1,
              "start": 274,
              "end": 355
            }
          ]
        },
        {
          "limit": 420,
          "bytes": 343,
          "omitted": 1,
          "status": "ok",
          "items": [
            {
              "source": 1,
              "start": 274,
              "end": 435
            }
          ]
        },
        {
          "limit": 640,
          "bytes": 553,
          "omitted": 0,
          "status": "ok",
          "items": [
            {
              "source": 1,
              "start": 274,
              "end": 435
            },
            {
              "source": 0,
              "start": 224,
              "end": 292
            }
          ]
        },
        {
          "limit": 1024,
          "bytes": 899,
          "omitted": 0,
          "status": "ok",
          "items": [
            {
              "source": 1,
              "start": 157,
              "end": 435
            },
            {
              "source": 0,
              "start": 0,
              "end": 292
            }
          ]
        }
      ]
    },
    "pl": {
      "language": "pl",
      "query": "wejscie",
      "sources": [
        {
          "name": "Przewodnik po obserwatorium.md",
          "content": "OBSERWATORIUM NA GRANI  /  PRZEWODNIK\n\nRecepcję otwieramy o 18.00. Przed wyjściem do kopuły odbierz czerwoną latarkę i papierową mapę.\nZostaw wolne przejście przy dolnym teleskopie. Parking znajduje się poniżej kamiennych schodów.\n\nNocne wejście po 22:00 prowadzi przez wschodnią bramę. Główną bramę zamykamy o 22:00.\nZadzwoń dwa razy i poczekaj na przewodnika przed wejściem na dziedziniec.\n\nWschodnia ścieżka nie ma schodów. Po pokazie wróć tą samą drogą do autobusu."
        },
        {
          "name": "Rozkład autobusów.txt",
          "content": "Autobus wyrusza z rynku o 18:30 i 21:45. Podróż trwa piętnaście minut.\nNocne wejście wymaga wcześniejszej rezerwacji miejsca w autobusie powrotnym.\nOstatni autobus odjeżdża spod wschodniej bramy o 01:15."
        }
      ],
      "runs": [
        {
          "limit": 256,
          "bytes": 52,
          "omitted": 2,
          "status": "budget_too_small",
          "items": []
        },
        {
          "limit": 320,
          "bytes": 280,
          "omitted": 1,
          "status": "ok",
          "items": [
            {
              "source": 0,
              "start": 232,
              "end": 317
            }
          ]
        },
        {
          "limit": 420,
          "bytes": 357,
          "omitted": 1,
          "status": "ok",
          "items": [
            {
              "source": 0,
              "start": 232,
              "end": 391
            }
          ]
        },
        {
          "limit": 640,
          "bytes": 637,
          "omitted": 0,
          "status": "ok",
          "items": [
            {
              "source": 0,
              "start": 232,
              "end": 391
            },
            {
              "source": 1,
              "start": 71,
              "end": 203
            }
          ]
        },
        {
          "limit": 1024,
          "bytes": 816,
          "omitted": 0,
          "status": "ok",
          "items": [
            {
              "source": 0,
              "start": 135,
              "end": 391
            },
            {
              "source": 1,
              "start": 0,
              "end": 203
            }
          ]
        }
      ]
    }
  },
  "passages": {
    "en": {
      "source": "At dawn the path ends a few steps earlier than it did yesterday. The river has spread across the meadow overnight. Only the pale tips of the marker posts show where the path used to bend.\n\nA kingfisher makes the first sound. A short whistle comes from the alder. A moment later a streak of blue skims the water. The bird slips behind the reeds and returns with a small fish.\n\nWe set up the telescope on a dry patch of bank. A flock of lapwings moves in the distance. We count them several times as one bird after another disappears behind a clump of sedge.\n\nThe water is still by the pier. On a damp plank lies a feather flecked with tiny pale spots. We leave it where it is and make a sketch in the notebook.\n\nIn the afternoon we take the same path back. A much narrower trail crosses the sand beside our footprints. It leads to the first marker post and stops at the water.\n\nThat evening we compare the two sketches. Only then do we notice that the alder in the first drawing has two low branches. In the second drawing one of them is underwater.",
      "steps": [
        [
          [
            0,
            189
          ],
          [
            189,
            376
          ],
          [
            376,
            558
          ],
          [
            558,
            711
          ],
          [
            711,
            877
          ],
          [
            877,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            177,
            376
          ],
          [
            364,
            558
          ],
          [
            546,
            711
          ],
          [
            699,
            877
          ],
          [
            865,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            165,
            376
          ],
          [
            352,
            558
          ],
          [
            534,
            711
          ],
          [
            687,
            877
          ],
          [
            853,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            153,
            312
          ],
          [
            276,
            376
          ],
          [
            340,
            467
          ],
          [
            431,
            558
          ],
          [
            522,
            711
          ],
          [
            675,
            877
          ],
          [
            841,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            141,
            312
          ],
          [
            264,
            376
          ],
          [
            328,
            467
          ],
          [
            419,
            558
          ],
          [
            510,
            711
          ],
          [
            663,
            877
          ],
          [
            829,
            1000
          ],
          [
            952,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            129,
            312
          ],
          [
            252,
            376
          ],
          [
            316,
            467
          ],
          [
            407,
            558
          ],
          [
            498,
            711
          ],
          [
            651,
            818
          ],
          [
            758,
            877
          ],
          [
            817,
            1000
          ],
          [
            940,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            117,
            312
          ],
          [
            240,
            376
          ],
          [
            304,
            467
          ],
          [
            395,
            558
          ],
          [
            486,
            651
          ],
          [
            579,
            711
          ],
          [
            639,
            818
          ],
          [
            746,
            877
          ],
          [
            805,
            1000
          ],
          [
            928,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            105,
            312
          ],
          [
            228,
            376
          ],
          [
            292,
            467
          ],
          [
            383,
            558
          ],
          [
            474,
            651
          ],
          [
            567,
            711
          ],
          [
            627,
            818
          ],
          [
            734,
            877
          ],
          [
            793,
            1000
          ],
          [
            916,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            93,
            263
          ],
          [
            167,
            376
          ],
          [
            280,
            467
          ],
          [
            371,
            558
          ],
          [
            462,
            651
          ],
          [
            555,
            711
          ],
          [
            615,
            818
          ],
          [
            722,
            877
          ],
          [
            781,
            919
          ],
          [
            823,
            1000
          ],
          [
            904,
            1048
          ]
        ],
        [
          [
            0,
            189
          ],
          [
            81,
            263
          ],
          [
            155,
            312
          ],
          [
            204,
            376
          ],
          [
            268,
            467
          ],
          [
            359,
            558
          ],
          [
            450,
            651
          ],
          [
            543,
            711
          ],
          [
            603,
            818
          ],
          [
            710,
            877
          ],
          [
            769,
            919
          ],
          [
            811,
            1000
          ],
          [
            892,
            1048
          ]
        ]
      ]
    },
    "pl": {
      "source": "O świcie ścieżka kończy się kilka kroków wcześniej niż wczoraj. Rzeka przez noc weszła na łąkę. Z wody wystają tylko białe czubki słupków, które wyznaczały zakręt.\n\nPierwszy odzywa się zimorodek. Krótki gwizd dociera do nas znad olchy, a chwilę później nad taflą przemyka błękitna smuga. Ptak znika za trzcinami i wraca z małą rybą.\n\nRozstawiamy lunetę na suchym skrawku brzegu. Na drugim planie widać stado czajek. Liczymy je po kilka razy, bo co chwilę któraś znika za kępą turzycy.\n\nPrzy pomoście woda jest już spokojna. Na wilgotnej desce leży pióro nakrapiane jasnymi plamkami. Zostawiamy je na miejscu i robimy szkic w notesie.\n\nPo południu wracamy tą samą drogą. Na piasku obok naszych śladów biegnie drugi, znacznie węższy trop. Dochodzi do pierwszego słupka i urywa się tuż przy wodzie.\n\nWieczorem zestawiamy oba szkice. Dopiero teraz zauważamy, że olcha na pierwszym rysunku ma dwie dolne gałęzie. Na drugim jedna z nich jest już pod wodą.",
      "steps": [
        [
          [
            0,
            165
          ],
          [
            165,
            334
          ],
          [
            334,
            486
          ],
          [
            486,
            635
          ],
          [
            635,
            797
          ],
          [
            797,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            153,
            334
          ],
          [
            322,
            486
          ],
          [
            474,
            635
          ],
          [
            623,
            797
          ],
          [
            785,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            141,
            334
          ],
          [
            310,
            486
          ],
          [
            462,
            635
          ],
          [
            611,
            797
          ],
          [
            773,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            129,
            334
          ],
          [
            298,
            486
          ],
          [
            450,
            635
          ],
          [
            599,
            797
          ],
          [
            761,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            117,
            333
          ],
          [
            285,
            486
          ],
          [
            438,
            635
          ],
          [
            587,
            797
          ],
          [
            749,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            105,
            288
          ],
          [
            228,
            416
          ],
          [
            356,
            486
          ],
          [
            426,
            635
          ],
          [
            575,
            737
          ],
          [
            677,
            797
          ],
          [
            737,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            93,
            288
          ],
          [
            216,
            416
          ],
          [
            344,
            486
          ],
          [
            414,
            583
          ],
          [
            511,
            635
          ],
          [
            563,
            737
          ],
          [
            665,
            797
          ],
          [
            725,
            908
          ],
          [
            836,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            81,
            288
          ],
          [
            204,
            334
          ],
          [
            250,
            416
          ],
          [
            332,
            486
          ],
          [
            402,
            583
          ],
          [
            499,
            635
          ],
          [
            551,
            737
          ],
          [
            653,
            797
          ],
          [
            713,
            908
          ],
          [
            824,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            69,
            281
          ],
          [
            185,
            334
          ],
          [
            238,
            416
          ],
          [
            320,
            486
          ],
          [
            390,
            583
          ],
          [
            487,
            635
          ],
          [
            539,
            737
          ],
          [
            641,
            797
          ],
          [
            701,
            908
          ],
          [
            812,
            949
          ]
        ],
        [
          [
            0,
            165
          ],
          [
            57,
            272
          ],
          [
            164,
            334
          ],
          [
            226,
            416
          ],
          [
            308,
            486
          ],
          [
            378,
            583
          ],
          [
            475,
            635
          ],
          [
            527,
            737
          ],
          [
            629,
            797
          ],
          [
            689,
            899
          ],
          [
            791,
            949
          ]
        ]
      ]
    }
  },
  "tokens": [
    {
      "text": "Łódź i Gdańsk",
      "decoded": "Łódź i Gdańsk",
      "parts": [
        {
          "id": 0,
          "piece": "<s>",
          "special": true,
          "start": 0,
          "end": 0
        },
        {
          "id": 240963,
          "piece": "▁Łódź",
          "special": false,
          "start": 0,
          "end": 4
        },
        {
          "id": 17,
          "piece": "▁i",
          "special": false,
          "start": 5,
          "end": 6
        },
        {
          "id": 124894,
          "piece": "▁Gdańsk",
          "special": false,
          "start": 7,
          "end": 13
        },
        {
          "id": 2,
          "piece": "</s>",
          "special": true,
          "start": 0,
          "end": 0
        }
      ]
    },
    {
      "text": "Zażółć gęślą jaźń.",
      "decoded": "Zażółć gęślą jaźń.",
      "parts": [
        {
          "id": 0,
          "piece": "<s>",
          "special": true,
          "start": 0,
          "end": 0
        },
        {
          "id": 825,
          "piece": "▁Za",
          "special": false,
          "start": 0,
          "end": 2
        },
        {
          "id": 138371,
          "piece": "żół",
          "special": false,
          "start": 2,
          "end": 5
        },
        {
          "id": 1032,
          "piece": "ć",
          "special": false,
          "start": 5,
          "end": 6
        },
        {
          "id": 6,
          "piece": "▁",
          "special": false,
          "start": 7,
          "end": 8
        },
        {
          "id": 68322,
          "piece": "gę",
          "special": false,
          "start": 7,
          "end": 9
        },
        {
          "id": 3124,
          "piece": "ś",
          "special": false,
          "start": 9,
          "end": 10
        },
        {
          "id": 35091,
          "piece": "lą",
          "special": false,
          "start": 10,
          "end": 12
        },
        {
          "id": 79,
          "piece": "▁ja",
          "special": false,
          "start": 13,
          "end": 15
        },
        {
          "id": 17469,
          "piece": "ź",
          "special": false,
          "start": 15,
          "end": 16
        },
        {
          "id": 6419,
          "piece": "ń",
          "special": false,
          "start": 16,
          "end": 17
        },
        {
          "id": 5,
          "piece": ".",
          "special": false,
          "start": 17,
          "end": 18
        },
        {
          "id": 2,
          "piece": "</s>",
          "special": true,
          "start": 0,
          "end": 0
        }
      ]
    },
    {
      "text": "Ala ma kota.",
      "decoded": "Ala ma kota.",
      "parts": [
        {
          "id": 0,
          "piece": "<s>",
          "special": true,
          "start": 0,
          "end": 0
        },
        {
          "id": 21664,
          "piece": "▁Ala",
          "special": false,
          "start": 0,
          "end": 3
        },
        {
          "id": 291,
          "piece": "▁ma",
          "special": false,
          "start": 4,
          "end": 6
        },
        {
          "id": 20553,
          "piece": "▁kota",
          "special": false,
          "start": 7,
          "end": 11
        },
        {
          "id": 5,
          "piece": ".",
          "special": false,
          "start": 11,
          "end": 12
        },
        {
          "id": 2,
          "piece": "</s>",
          "special": true,
          "start": 0,
          "end": 0
        }
      ]
    },
    {
      "text": "🌿 Łódź i Gdańsk",
      "decoded": "🌿 Łódź i Gdańsk",
      "parts": [
        {
          "id": 0,
          "piece": "<s>",
          "special": true,
          "start": 0,
          "end": 0
        },
        {
          "id": 6,
          "piece": "▁",
          "special": false,
          "start": 0,
          "end": 2
        },
        {
          "id": 245311,
          "piece": "🌿",
          "special": false,
          "start": 0,
          "end": 2
        },
        {
          "id": 240963,
          "piece": "▁Łódź",
          "special": false,
          "start": 3,
          "end": 7
        },
        {
          "id": 17,
          "piece": "▁i",
          "special": false,
          "start": 8,
          "end": 9
        },
        {
          "id": 124894,
          "piece": "▁Gdańsk",
          "special": false,
          "start": 10,
          "end": 16
        },
        {
          "id": 2,
          "piece": "</s>",
          "special": true,
          "start": 0,
          "end": 0
        }
      ]
    }
  ]
}
