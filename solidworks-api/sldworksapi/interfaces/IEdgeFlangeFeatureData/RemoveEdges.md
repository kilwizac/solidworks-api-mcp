---
type: method
interface: IEdgeFlangeFeatureData
member: RemoveEdges
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP2
categories: [features, geometry]
---

# IEdgeFlangeFeatureData.RemoveEdges

Removes edges from this edge flange.

## Signature

```csharp
System.Int32 RemoveEdges(System.Object EdgeArray)
```

## Parameters

- `EdgeArray` (System.Object): Array of edges to remove

## Return Value

Error code as defined by swEdgeFlangeError_e

## Availability

SOLIDWORKS 2012 SP02, Revision Number 20.2

## Examples

- [Remove Edge from Edge Flange Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Edge_from_Edge_Flange_Feature_Example_CSharp.htm)
- [Remove Edge from Edge Flange Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Edge_from_Edge_Flange_Feature_Example_VBNET.htm)
- [Remove Edge from Edge Flange Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Edge_from_Edge_Flange_Feature_Example_VB.htm)

## See Also

- `IEdgeFlangeFeatureData.Edges`
- `IEdgeFlangeFeatureData.AddEdges`
- `IEdgeFlangeFeatureData.IGetEdges`
- `IEdgeFlangeFeatureData.ISetEdges`
