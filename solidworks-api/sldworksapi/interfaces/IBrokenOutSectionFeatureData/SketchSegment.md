---
type: property
interface: IBrokenOutSectionFeatureData
member: SketchSegment
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, sketches]
readonly: true
---

# IBrokenOutSectionFeatureData.SketchSegment

Gets the sketch segments that form the border of this broken-out section feature.

## Signature

```csharp
System.Object SketchSegment {get;}
```

## Return Value

Array of ISketchSegments

## Remarks

To get the sketch segments that form the border of this broken-out section feature:
1. Set the property IBrokenOutSectionFeatureData::EditSketch to true.
2. Call this property.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Broken-Out Section Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VB.htm)
- [Get Broken-Out Section Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VBNET.htm)
- [Get Broken-Out Section Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_CSharp.htm)

## See Also

- `IBrokenOutSectionFeatureData.GetSketchSegmentCount`
