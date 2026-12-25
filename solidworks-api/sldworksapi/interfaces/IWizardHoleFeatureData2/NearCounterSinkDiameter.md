---
type: property
interface: IWizardHoleFeatureData2
member: NearCounterSinkDiameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.NearCounterSinkDiameter

Gets or sets the diameter of the near side Hole Wizard countersink feature.

## Signature

```csharp
System.Double NearCounterSinkDiameter {get; set;}
```

## Return Value

Near side countersink diameter

## Remarks

This property is relevant only for swCounterSunk and swCounterSunkDrilled holes.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Select Near and Far Side Hole Wizard Countersink Options (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Near_and_Far_Side_Countersink_Hole_Options_Example_CSharp.htm)
- [Select Near and Far Side Hole Wizard Countersink Options (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Near_and_Far_Side_Countersink_Hole_Options_Example_VBNET.htm)
- [Select Near and Far Side Hole Wizard Countersink Options (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Near_and_Far_Side_Countersink_Hole_Options_Example_VB.htm)

## See Also

- `IWizardHoleFeatureData2.CounterSinkAngle`
- `IWizardHoleFeatureData2.CounterSinkDiameter`
- `IWizardHoleFeatureData2.FarCounterSinkAngle`
- `IWizardHoleFeatureData2.FarCounterSinkDiameter`
- `IWizardHoleFeatureData2.MidCounterSinkAngle`
- `IWizardHoleFeatureData2.MidCounterSinkDiameter`
- `IWizardHoleFeatureData2.NearCounterSinkAngle`
- `IWizardHoleFeatureData2.FarSideCounterSink`
- `IWizardHoleFeatureData2.NearSideCounterSink`
