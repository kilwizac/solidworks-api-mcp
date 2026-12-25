---
type: property
interface: IWizardHoleFeatureData2
member: AutoSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, selections]
readonly: false
---

# IWizardHoleFeatureData2.AutoSelect

Gets or sets whether to automatically select all or only specific bodies for the Hole Wizard feature to affect in a multibody part.

## Signature

```csharp
System.Boolean AutoSelect {get; set;}
```

## Return Value

True to automatically select all bodies, false to select specific bodies for IWizardHoleFeatureData2::FeatureScopeBodies or IWizardHoleFeatureData2::ISetFeatureScopeBodies

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWizardHoleFeatureData2.GetFeatureScopeBodiesCount`
- `IWizardHoleFeatureData2.IGetFeatureScopeBodies`
- `IWizardHoleFeatureData2.FeatureScope`
- `IWizardHoleFeatureData2.AutoSelectComponents`
