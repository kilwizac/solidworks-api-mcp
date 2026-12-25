---
type: property
interface: IWizardHoleFeatureData2
member: ThruHoleDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.ThruHoleDepth

Gets or sets the Hole Wizard feature through hole depth.

## Signature

```csharp
System.Double ThruHoleDepth {get; set;}
```

## Return Value

Through hole depth

## Remarks

For through holes, the depths depend on the geometry. Do not rely on the Set version of this property to set depths.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IWizardHoleFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IWizardHoleFeatureData2.html)

## See Also

- `IWizardHoleFeatureData2.ThruHoleDiameter`
- `IWizardHoleFeatureData2.ThruTapDrillDepth`
- `IWizardHoleFeatureData2.ThruTapDrillDiameter`
