---
type: method
interface: IDraftFeatureData2
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IDraftFeatureData2.ReleaseSelectionAccess

Releases access to the selections for this draft feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IDraftFeatureData::AccessSelections and IDraftFeatureData2::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
