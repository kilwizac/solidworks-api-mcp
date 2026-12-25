---
type: method
interface: IFlatPatternFeatureData
member: GetAddCornerTrim
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IFlatPatternFeatureData.GetAddCornerTrim

Gets whether to add a corner trim to the Flat-Pattern feature.

## Signature

```csharp
System.Boolean GetAddCornerTrim(out Feature PFeat)
```

## Parameters

- `PFeat` (Feature): Flat-Pattern feature object

## Return Value

True to add a corner trim, false to not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFlatPatternFeatureData.CornerTrimRatioToThickness`
- `IFlatPatternFeatureData.CornerTrimReliefDistance`
- `IFlatPatternFeatureData.CornerTrimReliefType`
- `IFlatPatternFeatureData.UseRatioToThickness`
- `IFlatPatternFeatureData.ShowSlitInCornerRelief`
