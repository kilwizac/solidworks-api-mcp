---
type: method
interface: IHemFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, selections]
---

# IHemFeatureData.ReleaseSelectionAccess

Releases access to the selections for this hem feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IHemFeatureData::AccessSelections and IHemFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
