---
type: property
interface: IRayTraceRendererOptions
member: IncludeAnnotationsInRendering
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions, ui]
readonly: false
---

# IRayTraceRendererOptions.IncludeAnnotationsInRendering

Gets or sets whether to include annotations and dimensions visible in the model when rendering to a file.

## Signature

```csharp
System.Boolean IncludeAnnotationsInRendering {get; set;}
```

## Return Value

True to include annotations and dimensions visible in the model when rendering to a file, false to not

## Remarks

This property is only available when rendering to a file; this property is not available when only invoking the final render window.

To render the annotations and dimensions visible in the model to a separate image file, call IRayTraceRendererOptions::RenderAnnotationsToSeparateImage.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Include Note in Render File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Include_Note_in_Render_File_Example_CSharp.htm)
- [Include Note in Render File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Include_Note_in_Render_File_Example_VBNET.htm)
- [Include Note in Render File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Include_Note_in_Render_File_Example_VB.htm)
