---
type: property
interface: ISketchSegment
member: Color
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [sketches]
readonly: false
---

# ISketchSegment.Color

Gets or sets the color of this sketch segment. Sketch segment color is only supported in drawing documents.

## Signature

```csharp
System.Int32 Color {get; set;}
```

## Return Value

COLORREF value for this sketch segment

## Remarks

Sketch segment color is only supported in drawing documents.

In drawing documents, sketch segments can be created on a layer that has specific visual properties. The color value specified with this property overrides the layer color.

Use the ISketchSegment::LayerOverride to determine if this sketch segment is currently using its default layer color.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Temporary Axes in Each Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Temporary_Axes_in_Each_Drawing_View_Example_VB.htm)

## See Also

- `ISketchSegment.Layer`
- `ISketchSegment.Style`
- `ISketchSegment.Width`
