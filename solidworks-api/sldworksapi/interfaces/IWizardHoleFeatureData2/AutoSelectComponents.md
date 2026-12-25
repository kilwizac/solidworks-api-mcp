---
type: property
interface: IWizardHoleFeatureData2
member: AutoSelectComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, selections]
readonly: false
---

# IWizardHoleFeatureData2.AutoSelectComponents

Gets or sets whether to auto-select all components that this assembly Hole Wizard feature affects in model.

## Signature

```csharp
System.Boolean AutoSelectComponents {get; set;}
```

## Return Value

True to auto-select all affected components, false to not (use the selected components only or set IWizardHoleFeatureData2::AutoSelect to true)

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IWizardHoleFeatureData2.AssemblyFeatureScope`
- `IWizardHoleFeatureData2.PropagateFeatureToParts`
