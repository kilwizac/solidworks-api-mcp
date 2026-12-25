---
type: method
interface: ILoop2
member: IGetCoEdges
returns: CoEdge
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# ILoop2.IGetCoEdges

Gets the coedges in this loop.

## Signature

```csharp
CoEdge IGetCoEdges(System.Int32 NumCoEdges)
```

## Parameters

- `NumCoEdges` (System.Int32): Number of coedges in this loop

## Return Value

- in-process, unmanaged C++: Pointer to an array of coedges

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ILoop2::GetCoEdgeCount to get NumCoEdges.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ILoop2.GetCoEdges`
- `ILoop2.GetFirstCoEdge`
- `ILoop2.IGetFirstCoEdge`
- `ICoEdge.GetNext`
- `ICoEdge.IGetNext`
