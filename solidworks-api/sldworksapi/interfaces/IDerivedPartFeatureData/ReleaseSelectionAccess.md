---
type: method
interface: IDerivedPartFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features, parts, selections]
---

# IDerivedPartFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this derived part feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IDerivedPartFeatureData::AccessSelections or IDerivedPartFeatureData::IAccessSelections puts the model into a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
