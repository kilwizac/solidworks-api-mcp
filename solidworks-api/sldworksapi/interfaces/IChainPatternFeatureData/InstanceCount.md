---
type: property
interface: IChainPatternFeatureData
member: InstanceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IChainPatternFeatureData.InstanceCount

Gets or sets the number of pattern instances in this chain pattern feature.

## Signature

```csharp
System.Int32 InstanceCount {get; set;}
```

## Return Value

Number of pattern instances

## Remarks

This property is available to all types of chain patterns when IChainPatternFeatureData::FillPath is false.

If the pattern instances are not equally spaced, then use IChainPatternFeatureData::Spacing to specify the distance between each pattern instance.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Create and Modify Distance Chain Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_CSharp.htm)
- [Create and Modify Distance Chain Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_VBNET.htm)
- [Create and Modify Distance Chain Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_VB.htm)
