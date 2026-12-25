---
type: method
interface: ISketchPicture
member: SetSize
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features, sketches]
---

# ISketchPicture.SetSize

Sets the size of the picture on the sketch.

## Signature

```csharp
System.Boolean SetSize(System.Double Width, System.Double Height, System.Boolean AspectRatioLocked)
```

## Parameters

- `Width` (System.Double): Width of the picture in meters
- `Height` (System.Double): Height of the picture in meters
- `AspectRatioLocked` (System.Boolean): True to keep a fixed width and height aspect ratio, false to not

## Return Value

True if the size of the picture is set, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchPicture.GetSize`
