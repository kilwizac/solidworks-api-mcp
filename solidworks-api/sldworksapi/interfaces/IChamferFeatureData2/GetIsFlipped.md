---
type: method
interface: IChamferFeatureData2
member: GetIsFlipped
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IChamferFeatureData2.GetIsFlipped

Gets whether the chamfer feature is flipped.

## Signature

```csharp
System.Boolean GetIsFlipped(System.Object Entity)
```

## Parameters

- `Entity` (System.Object): Edge, face, or loop

## Return Value

True if the chamfer feature is flipped, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Edge Chamfer Distances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_CSharp.htm)
- [Get Edge Chamfer Distances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VBNET.htm)
- [Get Edge Chamfer Distances (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VB.htm)

## See Also

- `IChamferFeatureData2.SetIsFlipped`
