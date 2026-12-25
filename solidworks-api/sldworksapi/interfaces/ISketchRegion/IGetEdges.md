---
type: method
interface: ISketchRegion
member: IGetEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [geometry, sketches]
---

# ISketchRegion.IGetEdges

Gets the edges on this sketch region.

## Signature

```csharp
Edge IGetEdges(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of edges

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchRegion::GetEdgesCount to get the value for Count.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISketchRegion.GetEdges`
