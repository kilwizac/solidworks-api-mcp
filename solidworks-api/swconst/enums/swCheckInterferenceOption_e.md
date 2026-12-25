---
type: enum
name: swCheckInterferenceOption_e
docset: swconst
member_count: 3
categories: [constants]
---

# swCheckInterferenceOption_e

Check interference options. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swBodyInterference_IncludeCoincidentFaces` | 2 | Abutment (i.e., faces touching each other) type of clash |
| `swBodyInterference_OptionDefault` | 1 | If this option specified, then swBodyInterference_IncludeCoincidentFaces and swBodyInterference_ReturnInterferingObject are set to false |
| `swBodyInterference_ReturnInterferingObject` | 4 | Return face and body arrays |
