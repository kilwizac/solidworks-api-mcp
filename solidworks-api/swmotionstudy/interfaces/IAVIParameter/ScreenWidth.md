---
type: property
interface: IAVIParameter
member: ScreenWidth
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IAVIParameter.ScreenWidth

Gets or sets the width at which to display the animation on the screen.

## Signature

```csharp
System.Int32 ScreenWidth {get; set;}
```

## Return Value

Width at which to display the animation on the screen

## Remarks

This property is only available when the image size is Custom.

To set the height of the image, call AVIParameter::ScreenHeight. To preserve the aspect ratio of the animation, specify screen ratio or a value.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
