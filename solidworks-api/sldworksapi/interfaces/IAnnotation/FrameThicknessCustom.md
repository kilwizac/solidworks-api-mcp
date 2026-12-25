---
type: property
interface: IAnnotation
member: FrameThicknessCustom
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.FrameThicknessCustom

Gets or sets the frame's line thickness for this annotation.

## Signature

```csharp
System.Double FrameThicknessCustom {get; set;}
```

## Return Value

Value of frame's line thickness

## Remarks

IAnnotation::UseDocDispFrame must be false for this property to have any effect.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.FrameLineStyle`
- `IAnnotation.FrameThickness`
