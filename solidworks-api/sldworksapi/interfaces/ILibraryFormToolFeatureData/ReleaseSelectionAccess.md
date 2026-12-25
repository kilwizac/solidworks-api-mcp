---
type: method
interface: ILibraryFormToolFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features, selections]
---

# ILibraryFormToolFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this library forming tool feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ILibraryFormToolFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2025 SP02, Revision Number 33.2
