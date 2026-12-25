---
type: property
interface: IWizardHoleFeatureData2
member: FeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.FeatureScope

Gets or sets whether to use scope for the Hole Wizard feature in a multibody part.

## Signature

```csharp
System.Boolean FeatureScope {get; set;}
```

## Return Value

| When set to... | Then... |
|---|---|
| True | Only the specified bodies in the multibody part are affected by the Hole Wizard feature |
| False | All of the bodies in the multibody part are affected by the Hole Wizard feature |

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWizardHoleFeatureData2.GetFeatureScopeBodiesCount`
- `IWizardHoleFeatureData2.IGetFeatureScopeBodies`
- `IWizardHoleFeatureData2.ISetFeatureScopeBodies`
- `IWizardHoleFeatureData2.AutoSelect`
- `IWizardHoleFeatureData2.FeatureScopeBodies`
