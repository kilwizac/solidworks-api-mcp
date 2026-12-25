---
type: method
interface: IBody2
member: IGetEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IGetEdges

Gets the edges for this body.

## Signature

```csharp
Edge IGetEdges(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of edges

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IBody2::GetEdgeCount to determine the size of the array.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.GetEdges`
- `IModelDocExtension.SelectAll`
