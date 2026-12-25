---
type: method
interface: IMacroFeatureData
member: GetFaceUserId
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry, ui]
---

# IMacroFeatureData.GetFaceUserId

Gets the user-defined IDs for the specified face.

## Signature

```csharp
System.Boolean GetFaceUserId(Face2 Face, out System.Int32 Id1, out System.Int32 Id2)
```

## Parameters

- `Face` (Face2): Face
- `Id1` (System.Int32): First ID
- `Id2` (System.Int32): Second ID

## Return Value

True if the IDs are valid, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetEdgeIdType`
- `IMacroFeatureData.GetEdgeUserId`
- `IMacroFeatureData.GetEntitiesNeedUserId`
- `IMacroFeatureData.GetEntitiesNeedUserIdCount`
- `IMacroFeatureData.GetFaceIdType`
- `IMacroFeatureData.SetEdgeUserId`
- `IMacroFeatureData.SetFaceUserId`
