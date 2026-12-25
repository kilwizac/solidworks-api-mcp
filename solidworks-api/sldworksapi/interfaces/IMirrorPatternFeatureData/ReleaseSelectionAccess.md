---
type: method
interface: IMirrorPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP2
categories: [features, selections]
---

# IMirrorPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections used to define the mirror pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IMirrorPatternFeatureData::AccessSelections and IMirrorPatternFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2000 SP2, Revision Number 8.2

## Examples

- [Get Mirror Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Mirror Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Mirror Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Feature_Data_Example_VB.htm)
