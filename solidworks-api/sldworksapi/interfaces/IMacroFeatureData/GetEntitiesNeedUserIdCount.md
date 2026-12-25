---
type: method
interface: IMacroFeatureData
member: GetEntitiesNeedUserIdCount
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, ui]
---

# IMacroFeatureData.GetEntitiesNeedUserIdCount

Gets the number of faces and edges that need to be assigned user IDs for the macro feature.

## Signature

```csharp
void GetEntitiesNeedUserIdCount(Body2 Body, out System.Int32 FaceCount, out System.Int32 EdgeCount)
```

## Parameters

- `Body` (Body2): Body
- `FaceCount` (System.Int32): Number of faces
- `EdgeCount` (System.Int32): Number of edges

## Remarks

Call this method before calling IMacroFeatureData::IGetEntitiesNeedUserId to determine the size of the array for that method.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetEntitiesNeedUserId`
- `IMacroFeatureData.GetFaceIdType`
- `IMacroFeatureData.GetFaceUserId`
- `IMacroFeatureData.SetEdgeUserId`
- `IMacroFeatureData.SetFaceUserId`
