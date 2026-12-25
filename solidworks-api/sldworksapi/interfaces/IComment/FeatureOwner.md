---
type: property
interface: IComment
member: FeatureOwner
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: true
---

# IComment.FeatureOwner

Gets the feature that owns this comment.

## Signature

```csharp
Feature FeatureOwner {get;}
```

## Return Value

Pointer to the IFeature object that owns this comment

## Remarks

If the comment is not owned by a feature, then NULL is returned.

Because you cannot set the name of comment owned by a feature, use this property before using IComment::Name to determine if the comment is owned by a feature.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14
