---
type: method
interface: IPartingLineFeatureData
member: SetEntitiesToSplit
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingLineFeatureData.SetEntitiesToSplit

Sets the entities to use to split a face and add edges to the parting line feature.

## Signature

```csharp
void SetEntitiesToSplit(System.Object PVar)
```

## Parameters

- `PVar` (System.Object): Array of vertices or sketch segments

## Remarks

If sketch segments and vertices are specified, then a pair of vertices appear together; for example, segment1, vtx11, vtx12, segment2, vtx21, vtx22, vtx31, vtx32, and so on.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingLineFeatureData.ISetEntitiesToSplit`
- `IPartingLineFeatureData.GetEntitiesToSplit`
- `IPartingLineFeatureData.GetEntitiesToSplitCount`
- `IPartingLineFeatureData.IGetEntitiesToSplit`
- `IPartingLineFeatureData.SplitFaces`
- `IPartingLineFeatureData.SplitFacesOption`
