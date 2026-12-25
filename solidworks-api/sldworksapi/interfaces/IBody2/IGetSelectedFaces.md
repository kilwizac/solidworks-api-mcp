---
type: method
interface: IBody2
member: IGetSelectedFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry, selections]
---

# IBody2.IGetSelectedFaces

Gets the selected faces. For use with IBody2::GetProcessedBodyWithSelFace and intended for IGES routines.

## Signature

```csharp
Face2 IGetSelectedFaces(System.Int32 SelectedFaceCount)
```

## Parameters

- `SelectedFaceCount` (System.Int32): Number of selected faces

## Return Value

- in-process, unmanaged C++: Pointer to an array of selected faces

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IBody2::GetSelectedFaces to get SelectedFaceCount.

Do not use this method for general selection handling. If you want to handle items selected by the user or items selected with IModelDocExtension::SelectByID2, use ISelectionMgr::GetSelectedObject6.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IBody2.GetSelectedFaces`
- `IBody2.GetSelectedFaceCount`
- `IBody2.GetFirstSelectedFace`
- `IBody2.GetNextSelectedFace`
- `IBody2.IGetFirstSelectedFace`
- `IBody2.IGetNextSelectedFace`
- `IBody2.GetProcessedBodyWithSelFace`
- `IBody2.IGetProcessedBodyWithSelFace`
