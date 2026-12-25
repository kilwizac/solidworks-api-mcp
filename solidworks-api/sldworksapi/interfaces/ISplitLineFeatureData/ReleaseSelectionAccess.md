---
type: method
interface: ISplitLineFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# ISplitLineFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this split line feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISplitLineFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [ISplitLineFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISplitLineFeatureData.html)
- [Get Type of Split Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Type_of_Split_Line_Example_VB.htm)
