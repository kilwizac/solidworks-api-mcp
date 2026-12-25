---
type: method
interface: IComment
member: Delete
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IComment.Delete

Deletes a comment.

## Signature

```csharp
System.Boolean Delete()
```

## Return Value

True if the comment is deleted, false if not

## Remarks

The comment to delete must not be selected in the FeatureManager design tree. Use IModelDoc2::ClearSelection2 to ensure that the comment is not currently selected.

You must rebuild the FeatureManager design tree after deleting the comment. Use IFeatureManager::UpdateFeatureTree to perform this action.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `ICommentFolder.AddComment`
- `IFeature.AddComment`
- `IModelDocExtension.AddComment`
