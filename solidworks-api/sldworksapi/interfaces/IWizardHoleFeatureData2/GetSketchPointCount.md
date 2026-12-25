---
type: method
interface: IWizardHoleFeatureData2
member: GetSketchPointCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, sketches]
---

# IWizardHoleFeatureData2.GetSketchPointCount

Gets the number of center-hole sketch points in this Hole Wizard feature.

## Signature

```csharp
System.Int32 GetSketchPointCount()
```

## Return Value

Number of center-hole sketch points

## Remarks

Call this method before calling IWizardHoleFeatureData2::IGetSketchPoints.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Add Sketch Points in Hole Wizard Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_in_Wizard_Hole_Example_CSharp.htm)
- [Get and Add Sketch Points in Hole Wizard Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_in_Wizard_Hole_Example_VBNET.htm)
- [Get and Add Sketch Points in Hole Wizard Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_in_Wizard_Hole_Example_VB.htm)

## See Also

- `IWizardHoleFeatureData2.GetSketchPoints`
