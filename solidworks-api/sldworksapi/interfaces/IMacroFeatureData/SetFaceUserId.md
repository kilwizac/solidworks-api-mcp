---
type: method
interface: IMacroFeatureData
member: SetFaceUserId
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry, ui]
---

# IMacroFeatureData.SetFaceUserId

Sets user-defined IDs for the face for the macro feature.

## Signature

```csharp
System.Boolean SetFaceUserId(Face2 Face, System.Int32 Id1, System.Int32 Id2)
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

## Examples

- [Create Multibody Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multibody_Macro_Feature_Example_VB.htm)
- [Create Multibody Macro Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multibody_Macro_Feature_Example_VBNET.htm)
- [Create Multibody Macro Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multibody_Macro_Feature_Example_CSharp.htm)

## See Also

- `IMacroFeatureData.GetEdgeIdType`
- `IMacroFeatureData.GetEdgeUserId`
- `IMacroFeatureData.GetEntitiesNeedUserId`
- `IMacroFeatureData.GetEntitiesNeedUserIdCount`
- `IMacroFeatureData.GetFaceIdType`
- `IMacroFeatureData.GetFaceUserId`
- `IMacroFeatureData.IGetEntitiesNeedUserId`
- `IMacroFeatureData.SetEdgeUserId`
