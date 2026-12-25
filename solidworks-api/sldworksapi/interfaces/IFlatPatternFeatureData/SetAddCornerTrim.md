---
type: method
interface: IFlatPatternFeatureData
member: SetAddCornerTrim
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IFlatPatternFeatureData.SetAddCornerTrim

Sets whether to add corner trims to the Flat-Pattern feature.

## Signature

```csharp
void SetAddCornerTrim(System.Boolean BCT)
```

## Parameters

- `BCT` (System.Boolean): True to add corner trims, false to not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFlatPatternFeatureData.GetAddCornerTrim`
- `IFlatPatternFeatureData.CornerTrimRatioToThickness`
- `IFlatPatternFeatureData.CornerTrimReliefDistance`
- `IFlatPatternFeatureData.CornerTrimReliefType`
- `IFlatPatternFeatureData.UseRatioToThickness`
- `IFlatPatternFeatureData.ShowSlitInCornerRelief`
