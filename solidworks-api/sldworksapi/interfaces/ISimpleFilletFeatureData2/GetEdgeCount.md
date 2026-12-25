---
type: method
interface: ISimpleFilletFeatureData2
member: GetEdgeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.GetEdgeCount

Gets the number of edges on which to create a simple radius fillet.

## Signature

```csharp
System.Int32 GetEdgeCount()
```

## Return Value

Number of edges

## Remarks

Call this method before calling ISimpleFilletFeatureData2::IGetEdges to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Simple Fillet Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Simple_Fillet_Feature_Data_Example_VB.htm)
- [Get Simple Fillet Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Simple_Fillet_Feature_Data_Example_VBNET.htm)
- [Get Simple Fillet Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Simple_Fillet_Feature_Data_Example_CSharp.htm)

## See Also

- `ISimpleFilletFeatureData2.ISetEdges`
- `ISimpleFilletFeatureData2.Edges`
