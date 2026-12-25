---
type: method
interface: IFlatPatternFeatureData
member: GetBreakCorners
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IFlatPatternFeatureData.GetBreakCorners

Gets whether to add break corners to the Flat-Pattern feature.

## Signature

```csharp
System.Boolean GetBreakCorners(out Feature PFeat)
```

## Parameters

- `PFeat` (Feature): Flat-Pattern feature object

## Return Value

True to add break corners, false to not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFlatPatternFeatureData.SetBreakCorners`
- `IFlatPatternFeatureData.BreakCornerRadius`
- `IFlatPatternFeatureData.BreakCornerType`
- `IBreakCornerFeatureData`
