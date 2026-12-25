---
type: method
interface: IExtrudeFeatureData2
member: GetContoursCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.GetContoursCount

Gets the number of selected contours for this extrude feature.

## Signature

```csharp
System.Int32 GetContoursCount()
```

## Return Value

Number of selected contours

## Remarks

This method returns the total number of sketch contours and sketch regions used in the base sketch for this feature.

Call this method before calling IExtrudeFeatureData2::IGetContours.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Create Extrude Feature Using Sketch Contours (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_CSharp.htm)
- [Create Extrude Feature Using Sketch Contours (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VBNET.htm)
- [Create Extrude Feature Using Sketch Contours (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VB.htm)

## See Also

- `IExtrudeFeatureData2.ISetContours`
- `IExtrudeFeatureData2.Contours`
