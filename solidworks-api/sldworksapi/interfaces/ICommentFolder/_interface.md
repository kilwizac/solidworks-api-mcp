---
type: interface
interface: ICommentFolder
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ICommentFolder

Allows access to the Comment folder in the FeatureManager design tree.

## Remarks

| To... | Then use... |
|---|---|
| Get comments | ICommentFolder::GetComments, which returns an array of comments; ISelectionMgr::GetSelectedObject6, which returns a single comment |
| Add comments | ICommentFolder::AddComment; IFeature::AddComment; IModelDocExtension::AddComment |

## Examples

- [Get Comments in Comments Folder (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_CSharp.htm)
- [Get Comments in Comments Folder (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_VBNET.htm)
- [Get Comments in Comments Folder (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_VB.htm)

## See Also

- `IFeature`
- `IComment`

## Accessors

- `IFeature.GetSpecificFeature2`
