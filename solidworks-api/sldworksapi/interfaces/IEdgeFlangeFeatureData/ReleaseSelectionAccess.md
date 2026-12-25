---
type: method
interface: IEdgeFlangeFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry, selections]
---

# IEdgeFlangeFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this edge flange feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IEdgeFlangeFeatureData::AccessSelections and IEdgeFlangeFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2
