---
type: property
interface: IRayTraceRendererOptions
member: ImageWidth
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.ImageWidth

Gets or sets the width of the image.

## Signature

```csharp
System.Int32 ImageWidth {get; set;}
```

## Return Value

Width, in pixels, of the image

## Remarks

You can override the values set in this property and IRayTraceRendererOptions::ImageHeight by specifying Width and Height in IRayTraceRenderer::RenderToFile.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.ImageFormat`
- `IRayTraceRendererOptions.DefaultImagePath`
