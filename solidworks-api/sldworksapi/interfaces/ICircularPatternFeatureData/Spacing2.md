---
type: property
interface: ICircularPatternFeatureData
member: Spacing2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ICircularPatternFeatureData.Spacing2

Gets or sets the spacing between pattern instances in Direction 2 of this bidirectional circular pattern feature.

## Signature

```csharp
System.Double Spacing2 {get; set;}
```

## Return Value

Distance in radians between pattern instances in Direction 2

## Remarks

This property is only available when:
- ICircularPatternFeatureData::Direction2 is true, and
- ICircularPatternFeatureData::Symmetric is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Bidirectional Circular Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_CSharp.htm)
- [Create Bidirectional Circular Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_VBNET.htm)
- [Create Bidirectional Circular Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_VB.htm)

## See Also

- `ICircularPatternFeatureData.EqualSpacing2`
- `ICircularPatternFeatureData.TotalInstances2`
- `ICircularPatternFeatureData.Spacing`
