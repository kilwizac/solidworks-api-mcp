---
type: property
interface: ISketchedBendFeatureData
member: BendRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, sketches]
readonly: false
---

# ISketchedBendFeatureData.BendRadius

Gets or sets the bend radius of this sketched bend.

## Signature

```csharp
System.Double BendRadius {get; set;}
```

## Return Value

Bend radius in meters

## Remarks

This property is valid only if ISketchedBendFeatureData::UseDefaultBendRadius is false.

To use something other than the default bend radius, set:
- ISketchedBendFeatureData::UseDefaultBendRadius to false

- and -

- ISketchedBendFeatureData::UseGaugeTable to false.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [ISketchedBendFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISketchedBendFeatureData.html)
- [ISketchedBendFeatureData::UseGaugeTable](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchedBendFeatureData~UseGaugeTable.html)
- [Change Bend Radius of Sketched Bend (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Bend_Radius_of_Sketched_Bend_Example_VB.htm)
