---
type: property
interface: ICircularPatternFeatureData
member: EqualSpacing2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ICircularPatternFeatureData.EqualSpacing2

Gets or sets whether the pattern instances in Direction 2 are equally spaced in this bidirectional circular pattern feature.

## Signature

```csharp
System.Boolean EqualSpacing2 {get; set;}
```

## Return Value

True to use equal spacing in Direction 2, false to not

## Remarks

This property is only available when:
- ICircularPatternFeatureData::Direction2 is true and
- ICircularPatternFeatureData::Symmetric is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Bidirectional Circular Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_CSharp.htm)
- [Create Bidirectional Circular Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_VBNET.htm)
- [Create Bidirectional Circular Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_VB.htm)

## See Also

- `ICircularPatternFeatureData.Spacing2`
- `ICircularPatternFeatureData.TotalInstances2`
- `ICircularPatternFeatureData.EqualSpacing`
