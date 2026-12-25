---
type: property
interface: IWizardHoleFeatureData2
member: IFace
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# IWizardHoleFeatureData2.IFace

Gets the end-condition face of the Hole Wizard feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
Face2 IFace {get; set;}
```

## Return Value

Face

## Remarks

To set the end condition to a face, use IWizardHoleFeatureData2::SetEndConditionReference.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IWizardHoleFeatureData2.Face`
- `IWizardHoleFeatureData2.EndCondition`
- `IWizardHoleFeatureData2.GetEndConditionReference`
