---
type: property
interface: IWizardHoleFeatureData2
member: FarSideCounterSink
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP5
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.FarSideCounterSink

Gets whether the far side option is selected for the Hole Wizard countersink feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Boolean FarSideCounterSink {get; set;}
```

## Return Value

True if the far side option for the countersink Hole Wizard feature is selected, false if not (see Remarks)

## Availability

SOLIDWORKS 2011 SP05, Revision Number 19.5

## Examples

- [Select Near and Far Side Hole Wizard Countersink Options (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Near_and_Far_Side_Countersink_Hole_Options_Example_CSharp.htm)
- [Select Near and Far Side Hole Wizard Countersink Options (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Near_and_Far_Side_Countersink_Hole_Options_Example_VBNET.htm)
- [Select Near and Far Side Hole Wizard Countersink Options (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Near_and_Far_Side_Countersink_Hole_Options_Example_VB.htm)

## See Also

- `IWizardHoleFeatureData2.NearSideCounterSink`
- `IWizardHoleFeatureData2.NearCounterSinkAngle`
- `IWizardHoleFeatureData2.NearCounterSinkDiameter`
- `IWizardHoleFeatureData2.CounterSinkAngle`
- `IWizardHoleFeatureData2.CounterSinkDiameter`
- `IWizardHoleFeatureData2.MidCounterSinkAngle`
- `IWizardHoleFeatureData2.MidCounterSinkDiameter`
