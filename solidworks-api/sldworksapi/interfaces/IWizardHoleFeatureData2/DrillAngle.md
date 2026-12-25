---
type: property
interface: IWizardHoleFeatureData2
member: DrillAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.DrillAngle

Gets or sets the drill angle for a Hole Wizard feature.

## Signature

```csharp
System.Double DrillAngle {get; set;}
```

## Return Value

Drill angle

## Remarks

This property is relevant only for swSimpleDrilled, swTaperedDrilled, swCounterBoreDrilled, swCounterSunkDrilled, and swCounterDrilledDrilled holes.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See Create Holes Using Hole Wizard and Sketch Points examples in IWizardHoleFeatureData2.

## See Also

- `IWizardHoleFeatureData2.CounterDrillAngle`
- `IWizardHoleFeatureData2.CounterDrillDepth`
- `IWizardHoleFeatureData2.CounterDrillDiameter`
