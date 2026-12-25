---
type: method
interface: IMidSurface3
member: GetFacePairCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IMidSurface3.GetFacePairCount

Gets the number of parallel pairs of faces found in the original part body that were used to calculate the midsurface feature.

## Signature

```csharp
System.Int32 GetFacePairCount()
```

## Return Value

Number of parallel face pairs from the original part body

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMidSurface3.GetFirstFacePair`
- `IMidSurface3.GetNextFacePair`
- `IMidSurface3.IGetFirstFacePair`
- `IMidSurface3.IGetNextFacePair`
