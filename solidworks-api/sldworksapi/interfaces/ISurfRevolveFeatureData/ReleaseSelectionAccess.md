---
type: method
interface: ISurfRevolveFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, selections]
---

# ISurfRevolveFeatureData.ReleaseSelectionAccess

Releases access to the selections for this surface revolve feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISurfRevolveFeatureData::AccessSelections and ISurfRevolveFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
