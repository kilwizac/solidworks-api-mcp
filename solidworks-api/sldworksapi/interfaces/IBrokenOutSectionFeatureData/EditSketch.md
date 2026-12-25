---
type: property
interface: IBrokenOutSectionFeatureData
member: EditSketch
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, sketches]
readonly: false
---

# IBrokenOutSectionFeatureData.EditSketch

Gets or sets whether to place this broken-out section feature in edit sketch mode.

## Signature

```csharp
System.Boolean EditSketch {get; set;}
```

## Return Value

True to place this feature in edit sketch mode, false to not (see Remarks)

## Remarks

To get the sketch segments that circumscribe this broken-out section feature:
1. Set this property to true.
2. Call IBrokenOutSectionFeatureData::SketchSegment or IBrokenOutSectionFeatureData::IGetSketchSegment.

To set the depth or depth reference for this broken-out section feature:
1. Set this property to false.
2. Call IBrokenOutSectionFeatureData::Depth or IBrokenOutSectionFeatureData::DepthReference.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Broken-Out Section Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_CSharp.htm)
- [Get Broken-Out Section Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VBNET.htm)
- [Get Broken-Out Section Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VB.htm)
