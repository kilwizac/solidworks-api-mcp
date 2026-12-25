---
type: method
interface: IModelDoc2
member: SaveBMP
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.SaveBMP

Saves the current view as a bitmap (BMP) file.

## Signature

```csharp
System.Boolean SaveBMP(System.String FileNameIn, System.Int32 WidthIn, System.Int32 HeightIn)
```

## Parameters

- `FileNameIn` (System.String): Path and file name of the new BMP file
- `WidthIn` (System.Int32): Width of the BMP
- `HeightIn` (System.Int32): Height of the BMP

## Return Value

True if file is created successfully, false if not

## Remarks

Include the full path to the file in FilenameIn and use filename extension of .bmp.

If WidthIn or the HeightIn is less than or equal to 0, then the view size is based on the current window size.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Save Model as Bitmap (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Model_as_Bitmap_Example_CSharp.htm)
- [Save Model as Bitmap (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Model_as_Bitmap_Example_VBNET.htm)
- [Save Model as Bitmap (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Model_as_Bitmap_Example_VB.htm)

## See Also

- `ISldWorks.GetPreviewBitmapFile`
- `ISldWorks.GetPreviewBitmap`
