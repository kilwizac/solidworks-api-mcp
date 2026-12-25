---
type: property
interface: IAnnotation
member: Color
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
readonly: false
---

# IAnnotation.Color

Gets or sets the color of this annotation. Annotation color is supported only in SOLIDWORKS drawings.

## Signature

```csharp
System.Int32 Color {get; set;}
```

## Return Value

COLORREF value for the color of this annotation

## Remarks

In Drawing documents, you can create annotations on a layer that has specific visual properties. The color value specified with this property overrides the layer color.

Use IAnnotation::LayerOverride to determine whether this annotation is using its default layer color.

## Availability

SOLIDWORKS 99, datecode 1999207
