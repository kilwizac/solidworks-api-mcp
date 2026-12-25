---
type: method
interface: ISketchPicture
member: GetPixelmapSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features, sketches]
---

# ISketchPicture.GetPixelmapSize

Gets the size of the array for the picture pixels.

## Signature

```csharp
System.Int32 GetPixelmapSize(ref System.Int32 Width, ref System.Int32 Height)
```

The help page gives `Height` and `Width` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Width` (System.Int32): Number of columns in the pixel map
- `Height` (System.Int32): Number of rows in the pixel map

## Return Value

Size of the array of the picture pixels

## Remarks

Call this method before calling ISketchPicture::IGetPixelmap to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchPicture.GetPixelmap`
- `ISketchPicture.GetPointOnSketchFromPixel`
