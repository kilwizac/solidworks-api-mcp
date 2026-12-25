---
type: property
interface: IWizardHoleFeatureData2
member: TapDrillDiameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.TapDrillDiameter

Gets or sets the Hole Wizard feature tap drill diameter.

## Signature

```csharp
System.Double TapDrillDiameter {get; set;}
```

## Return Value

Tap drill diameter

## Remarks

This property is relevant only for:
- swTapBlind
- swTapBlindCounterSinkTop
- swTapThru
- swTapThruCounterSinkBottom
- swTapThruCounterSinkTop
- swTapThruCounterSinkTopBottom

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See Create Holes Using Hole Wizard and Sketch Points examples in IWizardHoleFeatureData2.

## See Also

- `IWizardHoleFeatureData2.TapDrillDepth`
- `IWizardHoleFeatureData2.TapType`
- `IWizardHoleFeatureData2.ThruTapDrillDepth`
- `IWizardHoleFeatureData2.ThruTapDrillDiameter`
