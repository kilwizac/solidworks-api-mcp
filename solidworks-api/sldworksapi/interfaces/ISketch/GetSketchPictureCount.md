---
type: method
interface: ISketch
member: GetSketchPictureCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketch.GetSketchPictureCount

Gets the number of pictures on this sketch.

## Signature

```csharp
System.Int32 GetSketchPictureCount()
```

## Return Value

Number of pictures on this sketch

## Remarks

Call this method before calling ISketch::IGetSketchPcitures to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketch.GetSketchPictures`
- `ISketchPicture`
