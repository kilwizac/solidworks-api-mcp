---
type: property
interface: IFlatPatternFeatureData
member: UseRatioToThickness
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IFlatPatternFeatureData.UseRatioToThickness

Gets or sets whether to use the ratio to thickness setting for the corner trim for the Flat-Pattern feature.

## Signature

```csharp
System.Boolean UseRatioToThickness {get; set;}
```

## Return Value

True to use the ratio to thickness setting, false to not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFlatPatternFeatureData.GetAddCornerTrim`
- `IFlatPatternFeatureData.SetAddCornerTrim`
- `IFlatPatternFeatureData.CornerTrimRatioToThickness`
- `IFlatPatternFeatureData.CornerTrimReliefDistance`
- `IFlatPatternFeatureData.CornerTrimReliefType`
- `IFlatPatternFeatureData.ShowSlitInCornerRelief`
