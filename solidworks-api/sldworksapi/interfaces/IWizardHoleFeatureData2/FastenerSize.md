---
type: property
interface: IWizardHoleFeatureData2
member: FastenerSize
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.FastenerSize

Gets the fastener size for this Wizard Hole feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.String FastenerSize {get; set;}
```

## Return Value

Fastener size

## Remarks

To set the fastener size for a Hole Wizard feature, use IWizardHoleFeatureData2::ChangeStandard. To modify this property, use IModeler::CopyWizardHole or IModeler::ICopyWizardHole.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See Create Holes Using Hole Wizard and Sketch Points examples in IWizardHoleFeatureData2.

## See Also

- `IWizardHoleFeatureData2.FastenerType2`
- `IWizardHoleFeatureData2.Standard2`
