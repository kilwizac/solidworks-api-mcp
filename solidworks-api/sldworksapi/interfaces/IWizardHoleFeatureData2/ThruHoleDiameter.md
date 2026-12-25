---
type: property
interface: IWizardHoleFeatureData2
member: ThruHoleDiameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.ThruHoleDiameter

Gets or sets the Hole Wizard feature through-hole diameter.

## Signature

```csharp
System.Double ThruHoleDiameter {get; set;}
```

## Return Value

Through-hole diameter

## Remarks

This property is not relevant for swTapered and swTaperedDrilled holes.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See Create Holes Using Hole Wizard and Sketch Points examples in IWizardHoleFeatureData2.

## See Also

- `IWizardHoleFeatureData2.ThruHoleDepth`
- `IWizardHoleFeatureData2.ThruTapDrillDepth`
- `IWizardHoleFeatureData2.ThruTapDrillDiameter`
