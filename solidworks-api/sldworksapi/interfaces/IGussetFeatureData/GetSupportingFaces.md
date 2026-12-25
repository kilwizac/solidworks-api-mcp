---
type: method
interface: IGussetFeatureData
member: GetSupportingFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IGussetFeatureData.GetSupportingFaces

Gets the two, adjacent, supporting faces for this gusset feature.

## Signature

```csharp
System.Boolean GetSupportingFaces(out Face2 PFace1, out Face2 PFace2)
```

## Parameters

- `PFace1` (Face2): Pointer to the first IFace2 object
- `PFace2` (Face2): Pointer to the second IFace2 object

## Return Value

True if both faces are returned, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Gusset Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Gusset_Feature_Data_Example_CSharp.htm)
- [Get Gusset Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Gusset_Feature_Data_Example_VBNET.htm)
- [Get Gusset Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Gusset_Feature_Data_Example_VB.htm)

## See Also

- `IGussetFeatureData.SetSupportingFaces`
