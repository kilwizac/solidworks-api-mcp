---
type: method
interface: IEnumModelViews
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, ui]
---

# IEnumModelViews.Next

Gets the next model view in the model views enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out ModelView Rgelt, out System.Int32 PceltFetched)
```

## Parameters

- `Celt` (System.Int32): Number of model views for the model views enumeration
- `Rgelt` (ModelView): Pointer to an array of model views of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of model views returned from the list; this value can be less than celt if you ask for more model views than exist, or it can be NULL if no more model views exist

## Remarks

For use in in-process DLLs only.
