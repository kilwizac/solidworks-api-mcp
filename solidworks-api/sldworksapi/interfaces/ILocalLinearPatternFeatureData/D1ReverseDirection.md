---
type: property
interface: ILocalLinearPatternFeatureData
member: D1ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.D1ReverseDirection

Gets or sets whether to reverse Direction 1 in this linear component pattern feature.

## Signature

```csharp
System.Boolean D1ReverseDirection {get; set;}
```

## Return Value

True to reverse Direction 1, false to not

## Remarks

This property is valid only if ILocalLinearPatternFeatureData::D1EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_SpacingAndInstances.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [ILocalLinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILocalLinearPatternFeatureData.html)

## See Also

- `ILocalLinearPatternFeatureData.GetD1AxisType`
- `ILocalLinearPatternFeatureData.D1Axis`
- `ILocalLinearPatternFeatureData.D1Spacing`
- `ILocalLinearPatternFeatureData.D1TotalInstances`
