---
type: method
interface: IPartingLineFeatureData
member: ISetEntitiesToSplit
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingLineFeatureData.ISetEntitiesToSplit

Sets the entities to use to split a face and add edges to the parting line feature.

## Signature

```csharp
void ISetEntitiesToSplit(System.Int32 Count, ref System.Object EntIn)
```

## Parameters

- `Count` (System.Int32): Number of entities
- `EntIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of vertices or sketch segments

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

If sketch segments and vertices are specified, then a pair of vertices appear together; for example, segment1, vtx11, vtx12, segment2, vtx21, vtx22, vtx31, vtx32, and so on.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingLineFeatureData.SetEntitiesToSplit`
- `IPartingLineFeatureData.GetEntitiesToSplit`
- `IPartingLineFeatureData.GetEntitiesToSplitCount`
- `IPartingLineFeatureData.IGetEntitiesToSplit`
- `IPartingLineFeatureData.SplitFaces`
- `IPartingLineFeatureData.SplitFacesOption`
