---
type: property
interface: IWizardHoleFeatureData2
member: Standard
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.Standard

Gets the design standard for this Hole Wizard feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.String Standard {get; set;}
```

## Return Value

Design standard

## Remarks

To set the fastener size, use IWizardHoleFeatureData2::ChangeStandard. To modify this property, use IModeler::CopyWizardHole and IModeler::ICopyWizardHole.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IWizardHoleFeatureData2.Standard2`
- `IWizardHoleFeatureData2.FastenerSize`
- `IWizardHoleFeatureData2.FastenerType2`
