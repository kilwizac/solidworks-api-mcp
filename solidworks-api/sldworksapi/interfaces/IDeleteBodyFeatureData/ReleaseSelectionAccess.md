---
type: method
interface: IDeleteBodyFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry, selections]
---

# IDeleteBodyFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this Body-Delete/Keep feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IDeleteBodyFeatureData::AccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
