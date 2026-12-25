---
type: method
interface: ISketch
member: IEnumSketchSegments
returns: EnumSketchSegments
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [sketches]
---

# ISketch.IEnumSketchSegments

Gets the sketch segments enumeration in this sketch.

## Signature

```csharp
EnumSketchSegments IEnumSketchSegments()
```

## Return Value

Sketch segments enumeration

## Remarks

Sketch segments include line, arc, spline, parabola, and ellipse entities.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Select All Sketch Segments (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Sketch_Segments_Example_CPlusPlus_COM.htm)

## See Also

- `ISketch.GetSketchSegments`
- `ISketch.GetSketchTextSegments`
- `ISketch.IEnumSketchTextSegments`
