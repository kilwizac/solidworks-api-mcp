---
type: property
interface: ILocalLinearPatternFeatureData
member: D2Axis
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.D2Axis

Gets or sets Direction 2 for this bidirectional linear component pattern feature.

## Signature

```csharp
System.Object D2Axis {get; set;}
```

## Return Value

Direction 2 entity: linear edge, line, axis, dimension, planar face, planar surface, conical face, conical surface, circular edge, or reference plane

## Remarks

Use ILocalLinearPatternFeatureData::GetD2AxisType to determine the type of object to pass to this property.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001 SP2, Revision Numbe 9.2

## See Also

- `ILocalLinearPatternFeatureData.D2ReverseDirection`
- `ILocalLinearPatternFeatureData.D2Spacing`
- `ILocalLinearPatternFeatureData.D2TotalInstances`
- `ILocalLinearPatternFeatureData.GetD2AxisType`
