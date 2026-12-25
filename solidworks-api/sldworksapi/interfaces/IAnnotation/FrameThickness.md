---
type: property
interface: IAnnotation
member: FrameThickness
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.FrameThickness

Gets or sets the frame's line thickness for this annotation.

## Signature

```csharp
System.Int32 FrameThickness {get; set;}
```

## Return Value

Frame's line thickness as defined by swLineWeights_e

## Remarks

IAnnotation::UseDocDispFrame must be false for this property to have any effect.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.FrameLineStyle`
- `IAnnotation.FrameThicknessCustom`
