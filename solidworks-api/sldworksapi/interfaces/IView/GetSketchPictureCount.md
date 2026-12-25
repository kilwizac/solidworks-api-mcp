---
type: method
interface: IView
member: GetSketchPictureCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, sketches, ui]
---

# IView.GetSketchPictureCount

Gets the number of sketch pictures imported to this view when a drawing is created from a part.

## Signature

```csharp
System.Int32 GetSketchPictureCount()
```

## Return Value

Number of sketch pictures in the view

## Remarks

Only sketch pictures orthogonal to this view are counted.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IView.GetSketchPictures`
- `IView.IGetSketchPictures`
