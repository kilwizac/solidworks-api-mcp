---
type: property
interface: IRayTraceRendererOptions
member: ImageHeight
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.ImageHeight

Gets or sets the height of the image.

## Signature

```csharp
System.Int32 ImageHeight {get; set;}
```

## Return Value

Height, in pixels, of the image

## Remarks

You can override the values set in this property and IRayTraceRendererOptions::ImageWidth by specifying Width and Height in IRayTraceRenderer::RenderToFile.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.ImageFormat`
- `IRayTraceRendererOptions.DefaultImagePath`
