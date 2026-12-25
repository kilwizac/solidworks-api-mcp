---
type: property
interface: IWizardHoleFeatureData2
member: ThruTapDrillDiameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.ThruTapDrillDiameter

Gets or sets the Hole Wizard feature through-tap drill diameter.

## Signature

```csharp
System.Double ThruTapDrillDiameter {get; set;}
```

## Return Value

Through-tap drill diameter

## Remarks

This property is only relevant for:
- swTapBlind
- swTapBlindCounterSinkTop
- swTapThru
- swTapThruCounterSinkBottom
- swTapThruCounterSinkTop
- swTapThruCounterSinkTopBottom

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IWizardHoleFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IWizardHoleFeatureData2.html)

## See Also

- `IWizardHoleFeatureData2.ThruHoleDepth`
- `IWizardHoleFeatureData2.ThruHoleDiameter`
- `IWizardHoleFeatureData2.ThruTapDrillDepth`
