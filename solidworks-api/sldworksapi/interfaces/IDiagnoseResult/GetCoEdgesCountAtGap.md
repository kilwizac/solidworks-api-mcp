---
type: method
interface: IDiagnoseResult
member: GetCoEdgesCountAtGap
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, geometry]
---

# IDiagnoseResult.GetCoEdgesCountAtGap

Gets the number of coedges at the specified gap.

## Signature

```csharp
System.Int32 GetCoEdgesCountAtGap(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index number of the gap to get

## Return Value

Number of coedges at that gap

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

Call this method before calling IDiagnoseResult::IGetCoEdgesAtGap.
