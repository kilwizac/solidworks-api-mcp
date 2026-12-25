---
type: method
interface: ISurfaceOffsetFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, selections]
---

# ISurfaceOffsetFeatureData.ReleaseSelectionAccess

Releases access to the selections for this surface offset feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISurfaceOffsetFeatureData::AccessSelections and ISurfaceOffsetFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Get Offset Surface Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_VB.htm)
- [Get Offset Surface Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_VBNET.htm)
- [Get Offset Surface Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_CSharp.htm)
