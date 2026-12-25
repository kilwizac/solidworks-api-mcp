---
type: method
interface: IModelDoc2
member: InsertSketchPicture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.InsertSketchPicture

Inserts a picture into the current sketch.

## Signature

```csharp
System.Boolean InsertSketchPicture(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path to image file including file extension

## Return Value

True if successful, false if not

## Remarks

Supported image types are:
- Windows bitmap (*.bmp)
- Tagged Image Format (*.tif)

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.InsertSketchPictureData`
