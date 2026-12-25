---
type: method
interface: IBrokenOutSectionFeatureData
member: GetSketchSegmentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, sketches]
---

# IBrokenOutSectionFeatureData.GetSketchSegmentCount

Gets the number of sketch segments that form the border of this broken-out section feature.

## Signature

```csharp
System.Int32 GetSketchSegmentCount()
```

## Return Value

Number of sketch segments

## Remarks

Before calling this method you must set IBrokenOutSectionFeatureData::EditSketch to true.

Call this method to set the Count parameter of IBrokenOutSectionFeatureData::IGetSketchSegment.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Broken-Out Section Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VB.htm)
- [Get Broken-Out Section Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VBNET.htm)
- [Get Broken-Out Section Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_CSharp.htm)

## See Also

- `IBrokenOutSectionFeatureData.SketchSegment`
