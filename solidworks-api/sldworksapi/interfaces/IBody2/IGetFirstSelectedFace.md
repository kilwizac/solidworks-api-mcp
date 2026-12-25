---
type: method
interface: IBody2
member: IGetFirstSelectedFace
returns: Face2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, geometry, selections]
---

# IBody2.IGetFirstSelectedFace

Gets the first selected face on this body. For use with IBody2::IGetProcessedBodyWithSelFace and intended for IGES routines.

## Signature

```csharp
Face2 IGetFirstSelectedFace()
```

## Return Value

First selected face

## Remarks

Do not use this method for general selection handling. If you want to handle items selected by the user or items selected with IModelDocExtension::SelectByID2, use ISelectionMgr::GetSelectedObject6.

## Examples

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.GetFirstSelectedFace`
- `IBody2.IGetNextSelectedFace`
- `IBody2.GetSelectedFaceCount`
- `IBody2.GetSelectedFaces`
- `IBody2.IGetSelectedFaces`
- `IBody2.IGetProcessedBodyWithSelFace`
- `IBody2.GetProcessedBodyWithSelFace`
