---
type: property
interface: IWizardHoleFeatureData2
member: CounterDrillDiameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.CounterDrillDiameter

Gets or sets the Hole Wizard feature counterdrill diameter.

## Signature

```csharp
System.Double CounterDrillDiameter {get; set;}
```

## Return Value

Counterdrill diameter

## Remarks

This property is relevant only for swCounterDrilled and swCounterDrilledDrilled holes.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See Create Holes Using Hole Wizard and Sketch Points examples in IWizardHoleFeatureData2.

## See Also

- `IWizardHoleFeatureData2.CounterDrillAngle`
- `IWizardHoleFeatureData2.CounterDrillDepth`
- `IWizardHoleFeatureData2.DrillAngle`
