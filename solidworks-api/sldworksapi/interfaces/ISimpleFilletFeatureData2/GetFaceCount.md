---
type: method
interface: ISimpleFilletFeatureData2
member: GetFaceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.GetFaceCount

Gets the number of faces on which to create a simple radius fillet.

## Signature

```csharp
System.Int32 GetFaceCount(System.Int32 WhichFaceList)
```

## Parameters

- `WhichFaceList` (System.Int32): Face as defined in swSimpleFilletWhichFaces_e

## Return Value

Number of faces

## Remarks

Call this method before calling ISimpleFilletFeatureData2::IGetFaces to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Data for Simple Fillet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Simple_Fillet_Example_CSharp.htm)
- [Get Data for Simple Fillet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Simple_Fillet_Example_VBNET.htm)
- [Get Data for Simple Fillet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Simple_Fillet_Example_VB.htm)

## See Also

- `ISimpleFilletFeatureData2.GetFaces`
- `ISimpleFilletFeatureData2.ISetFaces`
- `ISimpleFilletFeatureData2.SetFaces`
