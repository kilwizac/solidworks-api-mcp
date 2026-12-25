---
type: method
interface: IConnectionPointFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2010 SP1
categories: [features, selections]
---

# IConnectionPointFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this connection point feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IConnectionPointFeatureData::AccessSelections and IConnectionPointFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define the connection point feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2010 SP01, Revision Number 18.1
