---
type: method
interface: IMiterFlangeFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# IMiterFlangeFeatureData.ReleaseSelectionAccess

Releases access to the selections used to define the miter flange feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IMiterFlangeFeatureData::AccessSelections and IMiterFlangeFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2
