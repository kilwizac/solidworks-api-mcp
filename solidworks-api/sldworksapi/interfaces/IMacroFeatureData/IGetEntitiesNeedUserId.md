---
type: method
interface: IMacroFeatureData
member: IGetEntitiesNeedUserId
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, ui]
---

# IMacroFeatureData.IGetEntitiesNeedUserId

Gets a list of faces and edges that need be assigned user IDs for the macro feature.

## Signature

```csharp
void IGetEntitiesNeedUserId(Body2 Body, System.Int32 FaceCount, out Face2 Faces, System.Int32 EdgeCount, out Edge Edges)
```

## Parameters

- `Body` (Body2): Body containing the faces and edges
- `FaceCount` (System.Int32): Number of faces
- `Faces` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `EdgeCount` (System.Int32): Number of edges
- `Edges` (Edge):

  - in-process, unmanaged C++: Pointer to an array of edges

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IMacroFeatureData::GetEntitiesNeedUserIdCount to determine the size of the arrays.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetEdgeIdType`
- `IMacroFeatureData.GetEdgeUserId`
- `IMacroFeatureData.GetEntitiesNeedUserId`
- `IMacroFeatureData.GetFaceIdType`
- `IMacroFeatureData.GetFaceUserId`
- `IMacroFeatureData.SetEdgeUserId`
- `IMacroFeatureData.SetFaceUserId`
