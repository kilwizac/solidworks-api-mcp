---
type: method
interface: ISketchContour
member: IGetEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [geometry, sketches]
---

# ISketchContour.IGetEdges

Gets the edges in this sketch contour.

## Signature

```csharp
Edge IGetEdges(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of edges

## Return Value

- in-process, unmanaged C++: Pointer to an array of the edges

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchContour::GetEdgesCount to get the value for Count.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISketchContour.GetEdges`
