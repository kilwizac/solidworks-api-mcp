---
type: method
interface: IView
member: GetSketchPictures
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, sketches, ui]
---

# IView.GetSketchPictures

Gets all of the sketch pictures imported to this view when a drawing is created from a part.

## Signature

```csharp
System.Object GetSketchPictures()
```

## Return Value

Array of ISketchPictures

## Remarks

Only sketch pictures orthogonal to this view are returned.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IView.IGetSketchPictures`
- `IView.GetSketchPictureCount`
