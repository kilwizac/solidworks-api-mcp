---
type: method
interface: IFeature
member: AddComment
returns: Comment
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IFeature.AddComment

Adds a comment to this feature.

## Signature

```csharp
Comment AddComment(System.String Text)
```

## Parameters

- `Text` (System.String): Comment to add to this feature

## Return Value

Pointer to the IComment object

## Remarks

The comment is added in the Comment folder, but the comment is associated with this feature. If your pointer is on the feature in the FeatureManager design tree, then the comment is displayed as a ToolTip.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IComment.Delete`
- `IModelDocExtension.AddComment`
- `ICommentFolder.AddComment`
