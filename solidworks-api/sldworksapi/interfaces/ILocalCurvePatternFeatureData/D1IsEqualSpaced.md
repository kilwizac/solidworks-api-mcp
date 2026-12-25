---
type: property
interface: ILocalCurvePatternFeatureData
member: D1IsEqualSpaced
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D1IsEqualSpaced

Gets or sets whether to use equal spacing between instances of the pattern in Direction 1 for this curve-driven component pattern feature.

## Signature

```csharp
System.Boolean D1IsEqualSpaced {get; set;}
```

## Return Value

True to use equal spacing in Direction 1, false to use the value set by ILocalCurvePatternFeatureData::D1Spacing

## Remarks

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
- `ILocalCurvePatternFeatureData.D1InstanceCount`
- `ILocalCurvePatternFeatureData.D1ReferencePoint`
- `ILocalCurvePatternFeatureData.D1ReverseDirection`
- `ILocalCurvePatternFeatureData.D2IsEqualSpaced`
