---
type: property
interface: ILocalCircularPatternFeatureData
member: EqualSpacing
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ILocalCircularPatternFeatureData.EqualSpacing

Gets or sets whether to equally space the pattern instances in Direction 1 in this circular component pattern feature.

## Signature

```csharp
System.Boolean EqualSpacing {get; set;}
```

## Return Value

True to equally space the pattern instances in Direction 1, false to not

## Remarks

If this property is set to true, then ILocalCircularPatternFeatureData::Spacing is automatically set to 360 degrees.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the ILocalCircularPatternFeatureData example.

## See Also

- `ILocalCircularPatternFeatureData.EqualSpacing2`
