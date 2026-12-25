---
type: method
interface: IBody2
member: GetSelectedFaceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry, selections]
---

# IBody2.GetSelectedFaceCount

Gets the number of selected faces on this body. For use with IBody2::GetProcessedBodyWithSelFace and IBody2::IGetPrcoessedBodyWithSelFace and intended for IGES routines.

## Signature

```csharp
System.Int32 GetSelectedFaceCount()
```

## Return Value

Number of selected faces

## Remarks

Do not use this method for general selection handling. If you want to handle items selected by the user or items selected with IModelDocExtension::SelectByID2, use ISelectionMgr::GetSelectedObjectCount2.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Selected Faces on Processed Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_CSharp.htm)
- [Get Selected Faces on Processed Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_VBNET.htm)
- [Get Selected Faces on Processed Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_VB.htm)

## See Also

- `IBody2.GetFirstSelectedFace`
- `IBody2.GetNextSelectedFace`
- `IBody2.IGetFirstSelectedFace`
- `IBody2.IGetNextSelectedFace`
- `IBody2.IGetSelectedFaces`
- `IBody2.GetSelectedFaces`
