---
type: method
interface: IFlatPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# IFlatPatternFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this Flat-Pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IFlatPatternFeatureData::AccessSelections and IFlatPatternFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.1

## Examples

- [Get Fixed Face of Flat-Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Fixed_Face_of_Flat-Pattern_Feature_Example_VB.htm)
