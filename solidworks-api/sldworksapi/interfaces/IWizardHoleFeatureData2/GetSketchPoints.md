---
type: method
interface: IWizardHoleFeatureData2
member: GetSketchPoints
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, sketches]
---

# IWizardHoleFeatureData2.GetSketchPoints

Gets the center-hole sketch points in this Hole Wizard feature.

## Signature

```csharp
System.Object GetSketchPoints()
```

## Return Value

Array of center-hole sketch points

## Remarks

To add or remove sketch points in a Hole Wizard feature sketch (also called a location sketch), you must edit the sketch. After editing the sketch, update the Hole Wizard feature by calling IModelDoc2::ForceRebuild3.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Add Sketch Points in Hole Wizard Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_in_Wizard_Hole_Example_CSharp.htm)
- [Get and Add Sketch Points in Hole Wizard Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_in_Wizard_Hole_Example_VBNET.htm)
- [Get and Add Sketch Points in Hole Wizard Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_in_Wizard_Hole_Example_VB.htm)

## See Also

- `IWizardHoleFeatureData2.GetSketchPointCount`
- `IWizardHoleFeatureData2.IGetSketchPoints`
