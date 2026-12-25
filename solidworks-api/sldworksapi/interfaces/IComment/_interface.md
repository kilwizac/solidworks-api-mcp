---
type: interface
interface: IComment
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IComment

Allows access to the comments in the Comment folder in the FeatureManager design tree.

## Remarks

Remarks

| To... | Then use... |
|---|---|
| Get comments | ICommentFolder::GetComments, which returns an array of comments; ISelectionMgr::GetSelectedObject6, which returns a single comment |
| Add comments | ICommentFolder::AddComment; IFeature::AddComment; IModelDocExtension::AddComment |

## Examples

- [Get Comments in Comments Folder (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_CSharp.htm)
- [Get Comments in Comments Folder (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_VBNET.htm)
- [Get Comments in Comments Folder (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_VB.htm)

## See Also

- `ICommentFolder`

## Accessors

- `ICommentFolder.AddComment`
- `ICommentFolder.GetComments`
- `ICommentFolder.IGetComments`
- `IFeature.AddComment`
- `IModelDocExtension.AddComment`
