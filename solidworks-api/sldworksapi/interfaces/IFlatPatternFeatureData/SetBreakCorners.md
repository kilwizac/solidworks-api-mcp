---
type: method
interface: IFlatPatternFeatureData
member: SetBreakCorners
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IFlatPatternFeatureData.SetBreakCorners

Sets whether to add break corners to the Flat-Pattern feature.

## Signature

```csharp
void SetBreakCorners(System.Boolean BBreakCorner)
```

## Parameters

- `BBreakCorner` (System.Boolean): True to add break corners, false to not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFlatPatternFeatureData.GetBreakCorners`
- `IFlatPatternFeatureData.BreakCornerRadius`
- `IFlatPatternFeatureData.BreakCornerType`
- `IBreakCornerFeatureData`
