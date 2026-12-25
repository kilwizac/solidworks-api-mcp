---
type: property
interface: IBrokenOutSectionFeatureData
member: Depth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features]
readonly: false
---

# IBrokenOutSectionFeatureData.Depth

Gets or sets the depth of exposure of inner details of the model in the broken-out section feature.

## Signature

```csharp
System.Double Depth {get; set;}
```

## Return Value

Depth exposure of inner details (see Remarks)

## Remarks

Before setting this property, you must set IBrokenOutSectionFeatureData::EditSketch to false.

This property is valid only if IBrokenOutSectionFeatureData::DepthReference is null and the selection list is empty.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Broken-Out Section Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_CSharp.htm)
- [Get Broken-Out Section Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VBNET.htm)
- [Get Broken-Out Section Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VB.htm)
