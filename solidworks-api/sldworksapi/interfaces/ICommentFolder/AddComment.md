---
type: method
interface: ICommentFolder
member: AddComment
returns: Comment
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ICommentFolder.AddComment

Adds a comment to this folder.

## Signature

```csharp
Comment AddComment(System.String Text)
```

## Parameters

- `Text` (System.String): Comment to add to this folder

## Return Value

Pointer to the IComment object

## Remarks

To see this comment, use IFeatureManager::UpdateFeatureTree to rebuild the FeatureManager design tree.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Get Comments in Comments Folder (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_CSharp.htm)
- [Get Comments in Comments Folder (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_VBNET.htm)
- [Get Comments in Comments Folder (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_VB.htm)

## See Also

- `IComment.Delete`
- `IFeature.AddComment`
- `IModelDocExtension.AddComment`
