---
type: method
interface: ILoop2
member: GetCoEdgeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# ILoop2.GetCoEdgeCount

Gets the number of coedges in this loop.

## Signature

```csharp
System.Int32 GetCoEdgeCount()
```

## Return Value

Number of coedges in this loop

## Remarks

Call this method before calling ILoop2::IGetCoEdges to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Sense for Each Coedge in a Loop (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sense_for_Each_Coedge_in_a_Loop_Example_VB.htm)

## See Also

- `ILoop2.GetCoEdges`
- `ILoop2.GetFirstCoEdge`
- `ILoop2.IGetFirstCoEdge`
- `ICoEdge.GetNext`
- `ICoEdge.IGetNext`
