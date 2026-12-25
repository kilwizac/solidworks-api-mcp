---
type: method
interface: ILinearPatternFeatureData
member: GetD1AxisType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ILinearPatternFeatureData.GetD1AxisType

Gets the type of geometry used to determine Direction 1 of this linear pattern feature.

## Signature

```csharp
System.Int32 GetD1AxisType()
```

## Return Value

Geometry type used to create the linear pattern in Direction 1:
- 0 = axis or ref axis
- 1 = edge
- 2 = dimension
- 3 = sketch segment

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ILinearPatternFeatureData.D1ReverseDirection`
- `ILinearPatternFeatureData.D1Spacing`
- `ILinearPatternFeatureData.D1TotalInstances`
- `ILinearPatternFeatureData.GetD2AxisType`
