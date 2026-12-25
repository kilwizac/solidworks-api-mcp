---
type: method
interface: IBody2
member: GetNextSelectedFace
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry, selections]
---

# IBody2.GetNextSelectedFace

Gets the next selected face. For use with IBody2::GetProcessedBodyWithSelFace and intended for IGES routines.

## Signature

```csharp
System.Object GetNextSelectedFace()
```

## Return Value

Selected face

## Remarks

Do not use this method for general selection handling. If you want to handle items selected by the user or items selected with IModelDocExtension::SelectByID2, use ISelectionMgr::GetSelectedObject6.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.IGetNextSelectedFace`
- `IBody2.GetFirstSelectedFace`
- `IBody2.GetSelectedFaceCount`
- `IBody2.GetProcessedBodyWithSelFace`
- `IBody2.GetSelectedFaces`
- `IBody2.IGetFirstSelectedFace`
- `IBody2.IGetProcessedBodyWithSelFace`
