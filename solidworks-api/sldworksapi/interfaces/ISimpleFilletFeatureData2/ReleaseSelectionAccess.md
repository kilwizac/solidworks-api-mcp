---
type: method
interface: ISimpleFilletFeatureData2
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# ISimpleFilletFeatureData2.ReleaseSelectionAccess

Releases access to the selections used to define the simple fillet feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISimpleFilletFeatureData2::AccessSelections and ISimpleFilletFeatureData2::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
