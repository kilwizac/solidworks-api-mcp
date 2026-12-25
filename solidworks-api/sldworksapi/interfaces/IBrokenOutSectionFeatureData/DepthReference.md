---
type: property
interface: IBrokenOutSectionFeatureData
member: DepthReference
returns: Entity
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features]
readonly: false
---

# IBrokenOutSectionFeatureData.DepthReference

Gets or sets the geometry reference that defines the depth of exposure of inner details of the model in the broken-out section feature.

## Signature

```csharp
Entity DepthReference {get; set;}
```

## Return Value

IEntity (see Remarks)

## Remarks

Before setting this property, you must set IBrokenOutSectionFeatureData::EditSketch to false.

To set the depth reference you can either:
- Set this property to an IEntity object.

-or-

- Set this property to null and select the depth geometry in the drawing view.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Broken-Out Section Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VB.htm)
- [Get Broken-Out Section Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VBNET.htm)
- [Get Broken-Out Section Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_CSharp.htm)

## See Also

- `IBrokenOutSectionFeatureData.Depth`
