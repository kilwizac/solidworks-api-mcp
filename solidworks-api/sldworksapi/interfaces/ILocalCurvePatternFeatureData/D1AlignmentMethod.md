---
type: property
interface: ILocalCurvePatternFeatureData
member: D1AlignmentMethod
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D1AlignmentMethod

Gets or sets how to align the instances in this curve-driven component pattern feature.

## Signature

```csharp
System.Int32 D1AlignmentMethod {get; set;}
```

## Return Value

Alignment as defined in swLocalCurvePatternAlignment_e

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

For more information, see the Curve Driven Component Pattern topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Local Curve-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_CSharp.htm)
- [Create Local Curve-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_VBNET.htm)
- [Create Local Curve-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_VB.htm)

## See Also

- `ILocalCurvePatternFeatureData.D1CurveMethod`
- `ILocalCurvePatternFeatureData.D1Direction`
- `ILocalCurvePatternFeatureData.D1InstanceCount`
- `ILocalCurvePatternFeatureData.D1IsEqualSpaced`
- `ILocalCurvePatternFeatureData.D1ReferencePoint`
- `ILocalCurvePatternFeatureData.D1ReverseDirection`
- `ILocalCurvePatternFeatureData.D1Spacing`
