---
type: method
interface: IMacroFeatureData
member: GetEntitiesNeedUserId
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, ui]
---

# IMacroFeatureData.GetEntitiesNeedUserId

Gets a list of faces and edges that need be assigned user IDs for the macro feature.

## Signature

```csharp
void GetEntitiesNeedUserId(System.Object Body, out System.Object Faces, out System.Object Edges)
```

## Parameters

- `Body` (System.Object): Body containing the faces and edges
- `Faces` (System.Object): Array of faces
- `Edges` (System.Object): Array of edges

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

## See Also

- `IMacroFeatureData.GetEdgeIdType`
- `IMacroFeatureData.GetEdgeUserId`
- `IMacroFeatureData.GetEntitiesNeedUserIdCount`
- `IMacroFeatureData.GetFaceIdType`
- `IMacroFeatureData.GetFaceUserId`
- `IMacroFeatureData.SetEdgeUserId`
- `IMacroFeatureData.SetFaceUserId`
