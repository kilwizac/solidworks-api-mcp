---
type: property
interface: IWizardHoleFeatureData2
member: FastenerType2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.FastenerType2

Gets the fastener type for this Wizard Hole feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 FastenerType2 {get; set;}
```

## Return Value

Fastener type as defined in swWzdHoleStandardFastenerTypes_e

## Remarks

To set the fastener size for a Hole Wizard feature, use IWizardHoleFeatureData2::ChangeStandard. To modify this property, use IModeler::CopyWizardHole or IModeler::ICopyWizardHole.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IWizardHoleFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IWizardHoleFeatureData2.html)

## See Also

- `IWizardHoleFeatureData2.FastenerSize`
- `IWizardHoleFeatureData2.Standard2`
