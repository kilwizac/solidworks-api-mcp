---
type: property
interface: IChainPatternFeatureData
member: Spacing
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IChainPatternFeatureData.Spacing

Gets or sets the distance between the pattern instances in the path in this chain pattern feature.

## Signature

```csharp
System.Double Spacing {get; set;}
```

## Return Value

Distance between the pattern instances (see Remarks)

## Remarks

This property is only available for distance and linkage distance chain patterns when equal spacing is not set.

To:
- have SOLIDWORKS calculate the maximum number of pattern instances to fill the path using the specified distance, use IChainPatternFeatureData::FillPath.
  - or -
- set the number of pattern instances for the path using the specified distance, use IChainPatternFeatureData::InstanceCount.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Create and Modify Distance Chain Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_CSharp.htm)
- [Create and Modify Distance Chain Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_VBNET.htm)
- [Create and Modify Distance Chain Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_VB.htm)
