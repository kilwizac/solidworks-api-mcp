---
type: property
interface: IFlatPatternFeatureData
member: ShowSlitInCornerRelief
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IFlatPatternFeatureData.ShowSlitInCornerRelief

Get or set whether to show the slit in the corner relief of this Flat-Pattern feature.

## Signature

```csharp
System.Boolean ShowSlitInCornerRelief {get; set;}
```

## Return Value

True to display the slit in the corner relief of this feature, false to not

## Remarks

When you create a rectangular or circular corner relief that is smaller than the bend area, a slit is added so that the part can bend. Setting this property to true makes the slit available in the flat pattern.

This property corresponds to the Show Slit option in the Parameters section of the Flat-Pattern PropertyManager.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IFlatPatternFeatureData.CornerTrimReliefType`
- `IFlatPatternFeatureData.GetAddCornerTrim`
- `IFlatPatternFeatureData.SetAddCornerTrim`
- `IFlatPatternFeatureData.CornerTreatment`
- `IFlatPatternFeatureData.CornerTrimRatioToThickness`
- `IFlatPatternFeatureData.CornerTrimReliefDistance`
- `IFlatPatternFeatureData.UseRatioToThickness`
