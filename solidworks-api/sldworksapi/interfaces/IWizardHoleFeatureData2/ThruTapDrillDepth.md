---
type: property
interface: IWizardHoleFeatureData2
member: ThruTapDrillDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.ThruTapDrillDepth

Gets or sets the Hole Wizard feature through-tap drill depth.

## Signature

```csharp
System.Double ThruTapDrillDepth {get; set;}
```

## Return Value

Through-tap drill depth

## Remarks

For through holes, the depths depend on the geometry. Do not rely on the Set version of this property to set depths.

This property is only relevant for:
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

- `IWizardHoleFeatureData2.ThruHoleDepth`
- `IWizardHoleFeatureData2.ThruHoleDiameter`
- `IWizardHoleFeatureData2.ThruTapDrillDiameter`
