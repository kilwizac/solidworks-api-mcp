---
type: method
interface: IBaseFlangeFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# IBaseFlangeFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this base flange feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IBaseFlangeFeatureData::AccessSelections and IBaseFlangeFeatureData::IAccessSelections2 puts the model into a rollback state to allow access to the selections that define the base flange feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2
