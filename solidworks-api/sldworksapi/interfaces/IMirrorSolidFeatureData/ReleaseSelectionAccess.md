---
type: method
interface: IMirrorSolidFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, selections]
---

# IMirrorSolidFeatureData.ReleaseSelectionAccess

Releases access to the selections used to define the mirror solid feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IMirrorSolidFeatureData::AccessSelections and IMirrorSolidFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Mirror Solid Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Feature_Data_Example_CSharp.htm)
- [Get Mirror Solid Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Feature_Data_Example_VBNET.htm)
- [Get Mirror Solid Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Data_Example_VB.htm)
