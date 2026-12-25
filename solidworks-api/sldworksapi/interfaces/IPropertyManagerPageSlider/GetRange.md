---
type: method
interface: IPropertyManagerPageSlider
member: GetRange
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# IPropertyManagerPageSlider.GetRange

Gets the range of the slider.

## Signature

```csharp
void GetRange(out System.Int32 Min, out System.Int32 Max)
```

## Parameters

- `Min` (System.Int32): Minimum range of slider
- `Max` (System.Int32): Maximum range of slider

## Remarks

Use IPropertyManagerPageSlider::SetRange to set the range of the slider.

## Availability

SOLIDWORKS 2006 SP0 and later
