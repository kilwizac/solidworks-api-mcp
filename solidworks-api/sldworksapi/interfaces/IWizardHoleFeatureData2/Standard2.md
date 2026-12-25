---
type: property
interface: IWizardHoleFeatureData2
member: Standard2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.Standard2

Gets the design standard for this Hole Wizard feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 Standard2 {get; set;}
```

## Return Value

Design standard as defined in swWzdHoleStandards_e

## Remarks

If the Wizard Hole is using a copied/custom standard, then this property returns -1. In that case, use IWizardHoleFeatureData2::Standard to get the copied/custom standard.

To set the fastener size, use IWizardHoleFeatureData2::ChangeStandard. To modify this property, use IModeler::CopyWizardHole and IModeler::ICopyWizardHole.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IWizardHoleFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IWizardHoleFeatureData2.html)

## See Also

- `IWizardHoleFeatureData2.FastenerSize`
- `IWizardHoleFeatureData2.FastenerType2`
