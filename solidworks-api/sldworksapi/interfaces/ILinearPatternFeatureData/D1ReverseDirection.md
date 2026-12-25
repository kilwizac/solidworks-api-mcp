---
type: property
interface: ILinearPatternFeatureData
member: D1ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D1ReverseDirection

Gets whether to reverse Direction 1 in this linear pattern feature.

## Signature

```csharp
System.Boolean D1ReverseDirection {get; set;}
```

## Return Value

True to reverse Direction 1, false to not

## Remarks

This property is valid only if ILinearPatternFeatureData::D1EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_SpacingAndInstances.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

See the ILinearPatternFeatureData example.

## See Also

- `ILinearPatternFeatureData.GetD1AxisType`
- `ILinearPatternFeatureData.D1Axis`
- `ILinearPatternFeatureData.D1Spacing`
- `ILinearPatternFeatureData.D1TotalInstances`
