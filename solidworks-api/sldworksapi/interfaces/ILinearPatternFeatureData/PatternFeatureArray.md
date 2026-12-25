---
type: property
interface: ILinearPatternFeatureData
member: PatternFeatureArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.PatternFeatureArray

Gets or sets the seed features in this linear pattern feature.

## Signature

```csharp
System.Object PatternFeatureArray {get; set;}
```

## Return Value

Array of features for this pattern

## Remarks

This property is valid only if ILinearPatternFeatureData::BodyPattern is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Change Linear Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Linear_Pattern_Example_CSharp.htm)
- [Change Linear Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Linear_Pattern_Example_VBNET.htm)
- [Change Linear Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Linear_Pattern_Example_VB.htm)

## See Also

- `ILinearPatternFeatureData.GetPatternFeatureCount`
- `ILinearPatternFeatureData.IGetPatternFeatureArray`
- `ILinearPatternFeatureData.ISetPatternFeatureArray`
