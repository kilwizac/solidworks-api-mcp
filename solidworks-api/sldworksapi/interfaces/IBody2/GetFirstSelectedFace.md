---
type: method
interface: IBody2
member: GetFirstSelectedFace
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry, selections]
---

# IBody2.GetFirstSelectedFace

Gets the first selected face on this body. For use with IBody2::GetProcessedBodyWithSelFace and intended for IGES routines.

## Signature

```csharp
System.Object GetFirstSelectedFace()
```

## Return Value

First selected face

## Remarks

Do not use this method for general selection handling. If you want to handle items selected by the user or items selected with IModelDocExtension::SelectByID2, use ISelectionMgr::GetSelectedObject6.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.IGetFirstSelectedFace`
- `IBody2.GetNextSelectedFace`
- `IBody2.GetSelectedFaceCount`
