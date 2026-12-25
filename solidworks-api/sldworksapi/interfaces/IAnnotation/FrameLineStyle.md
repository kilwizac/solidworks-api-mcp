---
type: property
interface: IAnnotation
member: FrameLineStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.FrameLineStyle

Gets or sets the frame's line style for this annotation.

## Signature

```csharp
System.Int32 FrameLineStyle {get; set;}
```

## Return Value

Frame's line style as defined by swLineStyles_e

## Remarks

IAnnotation::UseDocDispFrame must be false for this property to have any effect.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.FrameThickness`
- `IAnnotation.FrameThicknessCustom`
