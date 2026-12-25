---
type: method
interface: ICircularPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features, selections]
---

# ICircularPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this circular pattern.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICircularPatternFeatureData::AccessSelections or ICircularPatternFeatureData::IAccessSelections2 puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.
