---
type: property
interface: ILocalCurvePatternFeatureData
member: D1Spacing
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D1Spacing

Gets or sets the distance between pattern instances in Direction 1 in this curve-driven component pattern feature.

## Signature

```csharp
System.Double D1Spacing {get; set;}
```

## Return Value

Distance between pattern instances in Direction 1 (see Remarks)

## Remarks

To set the spacing between pattern instances, set ILocalCurvePatternFeatureData::Dir1IsEqualSpaced to false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Local Curve-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_CSharp.htm)
- [Create Local Curve-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_VBNET.htm)
- [Create Local Curve-Driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_VB.htm)

## See Also

- `ILocalCurvePatternFeatureData.D1AlignmentMethod`
- `ILocalCurvePatternFeatureData.D1CurveMethod`
- `ILocalCurvePatternFeatureData.D1Direction`
- `ILocalCurvePatternFeatureData.D1InstanceCount`
- `ILocalCurvePatternFeatureData.D1ReferencePoint`
- `ILocalCurvePatternFeatureData.D1ReverseDirection`
- `ILocalCurvePatternFeatureData.D2Spacing`
