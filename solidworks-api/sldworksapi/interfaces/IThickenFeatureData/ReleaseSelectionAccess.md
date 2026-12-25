---
type: method
interface: IThickenFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IThickenFeatureData.ReleaseSelectionAccess

Releases the selections that created this thicken feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IThickenFeatureData::AccessSelections and IThickenFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Thicken Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Thicken_Feature_Example_VB.htm)
