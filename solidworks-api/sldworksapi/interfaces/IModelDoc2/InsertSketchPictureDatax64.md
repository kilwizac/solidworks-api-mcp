---
type: method
interface: IModelDoc2
member: InsertSketchPictureDatax64
returns: void
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.InsertSketchPictureDatax64

Inserts a picture into the current sketch in 64-bit applications.

## Signature

```csharp
void InsertSketchPictureDatax64(System.Int32 Width, System.Int32 Height, System.Int64 PDataIn)
```

## Parameters

- `Width` (System.Int32): Width of the image
- `Height` (System.Int32): Height of the image
- `PDataIn` (System.Int64): Pointer to a raw bitmap (HBITMAP) cast as a LONGLONG

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

A copy of the specified bitmap data is created. The SOLIDWORKS Design software does not release your bitmap object.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IModelDoc2.InsertSketchPictureData`
