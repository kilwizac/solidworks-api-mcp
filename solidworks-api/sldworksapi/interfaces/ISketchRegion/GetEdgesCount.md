---
type: method
interface: ISketchRegion
member: GetEdgesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [geometry, sketches]
---

# ISketchRegion.GetEdgesCount

Gets the number of edges for this sketch region.

## Signature

```csharp
System.Int32 GetEdgesCount()
```

## Return Value

Number of edges

## Remarks

Call this method before calling ISketchRegion::IGetEdges to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISketchRegion.GetEdges`
