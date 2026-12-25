---
type: method
interface: IJogFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, selections]
---

# IJogFeatureData.ReleaseSelectionAccess

Releases access to the selections for this jog feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IJogFeatureData::AccessSelections and IJogFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
