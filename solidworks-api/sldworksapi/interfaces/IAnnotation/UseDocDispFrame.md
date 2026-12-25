---
type: property
interface: IAnnotation
member: UseDocDispFrame
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.UseDocDispFrame

Gets or sets whether to use the document's frame's line style and thickness or a specified line style and thickness for this annotation.

## Signature

```csharp
System.Boolean UseDocDispFrame {get; set;}
```

## Return Value

True to use the document's frame's line style and thickness, false to use a specified line style and thickness

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.FrameLineStyle`
- `IAnnotation.FrameThickness`
- `IAnnotation.FrameThicknessCustom`
