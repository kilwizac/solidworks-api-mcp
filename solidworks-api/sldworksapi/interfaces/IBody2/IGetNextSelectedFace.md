---
type: method
interface: IBody2
member: IGetNextSelectedFace
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry, selections]
---

# IBody2.IGetNextSelectedFace

Gets the next selected face. For use with IBody2::GetProcessedBodyWithSelFace and intended for IGES routines.

## Signature

```csharp
Face2 IGetNextSelectedFace()
```

## Return Value

Pointer to the selected face

## Remarks

Do not use this method for general selection handling. If you want to handle items selected by the user or items selected with IModelDocExtension::SelectByID2, use ISelectionMgr::GetSelectedObject6.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.IGetFirstSelectedFace`
- `IBody2.GetNextSelectedFace`
- `IBody2.GetSelectedFaceCount`
- `IBody2.IGetSelectedFaces`
- `IBody2.GetSelectedFaces`
