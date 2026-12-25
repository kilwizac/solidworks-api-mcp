---
type: method
interface: IView
member: IGetSketchPictures
returns: SketchPicture
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, sketches, ui]
---

# IView.IGetSketchPictures

Gets all of the sketch pictures imported to this view when a drawing is created from a part.

## Signature

```csharp
SketchPicture IGetSketchPictures(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch pictures in this view

## Return Value

- in-process, unmanaged C++: Pointer to an array of ISketchPictures
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Use IView::GetSketchPictureCount to populate the Count parameter before calling this method. Only sketch pictures orthogonal to this view are returned.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IView.GetSketchPictures`
