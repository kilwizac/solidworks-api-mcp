---
type: property
interface: ICircularPatternFeatureData
member: Symmetric
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ICircularPatternFeatureData.Symmetric

Gets or sets whether to create a symmetric or asymmetric circular pattern feature in Direction 2.

## Signature

```csharp
System.Boolean Symmetric {get; set;}
```

## Return Value

True to create a symmetric circular pattern feature in Direction 2, false to create an asymmetrical circular pattern feature in Direction 2

## Remarks

This property is only available when ICircularPatternFeatureData::Direction2 is true.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Bidirectional Circular Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_CSharp.htm)
- [Create Bidirectional Circular Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_VBNET.htm)
- [Create Bidirectional Circular Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_VB.htm)

## See Also

- `ICircularPatternFeatureData.EqualSpacing2`
- `ICircularPatternFeatureData.Spacing2`
- `ICircularPatternFeatureData.TotalInstances2`
