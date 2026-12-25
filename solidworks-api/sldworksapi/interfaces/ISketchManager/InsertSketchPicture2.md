---
type: method
interface: ISketchManager
member: InsertSketchPicture2
returns: SketchPicture
docset: sldworksapi
deprecated: false
since_version: 2019 SP4
categories: [sketches]
---

# ISketchManager.InsertSketchPicture2

Inserts a picture on the current drawing sketch.

## Signature

```csharp
SketchPicture InsertSketchPicture2(System.String FileName, System.Boolean HighestResolution)
```

## Parameters

- `FileName` (System.String): Path to image file including file extension
- `HighestResolution` (System.Boolean): True to insert images up to 8192 pixels without compression, false to compress images to 2048 pixels before insertion (see Remarks)

## Return Value

Picture

## Remarks

If the document type is not a drawing, then HighestResolution defaults to false.

## Availability

SOLIDWORKS 2019 SP04, Revision Number 27.4

## Examples

- [Flip Sketch Picture (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Sketch_Picture_Example_VB.htm)
- [Flip Sketch Picture (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Sketch_Picture_Example_VBNET.htm)
- [Flip Sketch Picture (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Sketch_Picture_Example_CSharp.htm)
