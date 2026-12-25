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
void GetRange(ref System.Int32 Min, ref System.Int32 Max)
```

The help page gives `Max` and `Min` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Min` (System.Int32): Minimum range of slider
- `Max` (System.Int32): Maximum range of slider

## Remarks

Use IPropertyManagerPageSlider::SetRange to set the range of the slider.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
