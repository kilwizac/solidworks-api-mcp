---
type: property
interface: IWizardHoleFeatureData2
member: TapDrillDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.TapDrillDepth

Gets or sets the Hole Wizard feature tap drill depth.

## Signature

```csharp
System.Double TapDrillDepth {get; set;}
```

## Return Value

Tap drill depth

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

- `IWizardHoleFeatureData2.TapDrillDiameter`
- `IWizardHoleFeatureData2.TapType`
- `IWizardHoleFeatureData2.ThruTapDrillDepth`
- `IWizardHoleFeatureData2.ThruTapDrillDiameter`
