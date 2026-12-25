---
type: method
interface: IModelDoc2
member: InsertSketchPictureData
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.InsertSketchPictureData

Obsolete. Superseded by IModelDoc2::InsertSketchPictureDatax64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Inserts a picture into the current sketch.

## Signature

```csharp
void InsertSketchPictureData(System.Int16 Width, System.Int16 Height, System.Int32 PDataIn)
```

## Parameters

- `Width` (System.Int16): Width of the image
- `Height` (System.Int16): Height of the image
- `PDataIn` (System.Int32): Pointer to a raw bitmap (HBITMAP) cast as a long

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

A copy of the specified bitmap data is created. The SOLIDWORKS Design software does not release your bitmap object.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.InsertSketchPicture`
