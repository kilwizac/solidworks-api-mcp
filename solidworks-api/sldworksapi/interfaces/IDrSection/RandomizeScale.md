---
type: property
interface: IDrSection
member: RandomizeScale
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [drawings]
readonly: false
---

# IDrSection.RandomizeScale

Gets or sets whether to randomize the scale when auto hatching this section view.

## Signature

```csharp
System.Boolean RandomizeScale {get; set;}
```

## Return Value

True to randomize the scale when auto hatching, false to not

## Remarks

This property is valid only if IDrSectionView::GetAutoHatch is true.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IDrSection.ScaleHatchPattern`
