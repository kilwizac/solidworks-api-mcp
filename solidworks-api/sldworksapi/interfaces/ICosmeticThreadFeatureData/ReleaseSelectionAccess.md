---
type: method
interface: ICosmeticThreadFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [features, selections]
---

# ICosmeticThreadFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this cosmetic thread feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICosmeticThreadFeatureData::AccessSelections and ICosmeticThreadFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## Examples

- [Get Cosmetic Threads Features in a Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cosmetic_Threads_in_a_Part_Document_Example_VB.htm)
