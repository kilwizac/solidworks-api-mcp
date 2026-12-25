---
type: method
interface: IBreakCornerFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, selections]
---

# IBreakCornerFeatureData.ReleaseSelectionAccess

Releases access to selections for this break corner feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IBreakCornerFeatureData::AccessSelections or IBreakCornerFeatureData::IAccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
