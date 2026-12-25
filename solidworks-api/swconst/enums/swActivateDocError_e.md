---
type: enum
name: swActivateDocError_e
docset: swconst
member_count: 2
categories: [constants]
---

# swActivateDocError_e

Document activation errors. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swDocNeedsRebuildWarning` | 2 | The document that was activated needs to be rebuilt (your application can use EditRebuild on the PartDoc, AssemblyDoc, or DrawingDoc to perform the rebuild). |
| `swGenericActivateError` | 1 | An unspecified error was encountered, and the document was not activated. |

## Remarks

Bitmask
