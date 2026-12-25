---
type: property
interface: ISketchedBendFeatureData
member: BendAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, sketches]
readonly: false
---

# ISketchedBendFeatureData.BendAngle

Gets or sets the bend angle of this sketched bend.

## Signature

```csharp
System.Double BendAngle {get; set;}
```

## Return Value

0.261799 <= Bend angle in increments of 0.261799 radians (15 degrees) <= 1.5708

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [ISketchedBendFeatureData::OverrideValue](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchedBendFeatureData~OverrideValue.html)
- [Change Bend Radius of Sketched Bend (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Bend_Radius_of_Sketched_Bend_Example_VB.htm)
