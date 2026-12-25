---
type: method
interface: ISketchedBendFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections, sketches]
---

# ISketchedBendFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this sketched bend.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISketchedBendFeatureData::AccessSelections and ISketchedBendFeatureData::IAccessSelections2 put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2
