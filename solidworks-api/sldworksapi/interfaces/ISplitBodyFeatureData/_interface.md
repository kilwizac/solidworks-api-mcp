---
type: interface
interface: ISplitBodyFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features, geometry]
---

# ISplitBodyFeatureData

Allows access to a Split feature.

## Remarks

IFeature::GetTypeName2 and IFeature::GetTypeName return:
- Split for a feature that was created by splitting a part into multiple parts by using either IFeatureManager::PostSplitBody or the Split feature in the user interface. You can access a split-body feature's data using the ISplitBodyFeatureData interface.
- SplitBody for a body created by splitting a part and saving the body to a part. You cannot access the data of a split body saved to a part.

## Examples

- [Create Split Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_VB.htm)
- [Create Split Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_VBNET.htm)
- [Create Split Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_CSharp.htm)

## See Also

- `IFeatureManager.PreSplitBody`

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
