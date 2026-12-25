---
type: property
interface: ILocalLinearPatternFeatureData
member: D2ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.D2ReverseDirection

Gets or sets whether to reverse Direction 2 in this bidirectional linear component pattern feature.

## Signature

```csharp
System.Boolean D2ReverseDirection {get; set;}
```

## Return Value

True to reverse Direction 2, false to not

## Remarks

This property is valid only if ILocalLinearPatternFeatureData::D2EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_SpacingAndInstances.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [ILocalLinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILocalLinearPatternFeatureData.html)

## See Also

- `ILocalLinearPatternFeatureData.GetD2AxisType`
- `ILocalLinearPatternFeatureData.D1Axis`
- `ILocalLinearPatternFeatureData.D1Spacing`
- `ILocalLinearPatternFeatureData.D2TotalInstances`
