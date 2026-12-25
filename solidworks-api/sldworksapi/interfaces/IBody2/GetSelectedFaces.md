---
type: method
interface: IBody2
member: GetSelectedFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry, selections]
---

# IBody2.GetSelectedFaces

Gets the selected faces. For use with IBody2::GetProcessedBodyWithSelFace and intended for IGES routines.

## Signature

```csharp
System.Object GetSelectedFaces()
```

## Return Value

Array of selected faces

## Remarks

Do not use this method for general selection handling. If you want to handle items selected by the user or items selected with IModelDocExtension::SelectByID2, use ISelectionMgr::GetSelectedObject6.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Selected Faces on Processed Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_CSharp.htm)
- [Get Selected Faces on Processed Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_VBNET.htm)
- [Get Selected Faces on Processed Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_VB.htm)

## See Also

- `IBody2.IGetSelectedFaces`
- `IBody2.GetFirstSelectedFace`
- `IBody2.GetSelectedFaceCount`
- `IBody2.IGetFirstSelectedFace`
- `IBody2.IGetNextSelectedFace`
- `IBody2.GetNextSelectedFace`
- `IBody2.IGetProcessedBodyWithSelFace`
- `IBody2.GetProcessedBodyWithSelFace`
