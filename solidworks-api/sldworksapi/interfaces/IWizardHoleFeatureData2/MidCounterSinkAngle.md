---
type: property
interface: IWizardHoleFeatureData2
member: MidCounterSinkAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.MidCounterSinkAngle

Gets or sets the angle of the Hole Wizard middle countersink feature.

## Signature

```csharp
System.Double MidCounterSinkAngle {get; set;}
```

## Return Value

Middle countersink angle

## Remarks

This property is relevant only for swCounterSunk and swCounterSunkDrilled holes.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Holes Using Hole Wizard and Sketch Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Holes_using_Hole_Wizard_and_Sketch_Points_Example_VB.htm)

## See Also

- `IWizardHoleFeatureData2.CounterSinkAngle`
- `IWizardHoleFeatureData2.CounterSinkDiameter`
- `IWizardHoleFeatureData2.FarCounterSinkAngle`
- `IWizardHoleFeatureData2.FarCounterSinkDiameter`
- `IWizardHoleFeatureData2.MidCounterSinkDiameter`
- `IWizardHoleFeatureData2.NearCounterSinkAngle`
- `IWizardHoleFeatureData2.NearCounterSinkDiameter`
- `IWizardHoleFeatureData2.NearSideCounterSink`
- `IWizardHoleFeatureData2.FarSideCounterSink`
