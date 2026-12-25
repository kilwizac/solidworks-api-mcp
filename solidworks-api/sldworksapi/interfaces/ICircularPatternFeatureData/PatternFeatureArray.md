---
type: property
interface: ICircularPatternFeatureData
member: PatternFeatureArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ICircularPatternFeatureData.PatternFeatureArray

Gets or sets the seed features for the circular pattern feature.

## Signature

```csharp
System.Object PatternFeatureArray {get; set;}
```

## Return Value

Array of features used to create this circular pattern feature

## Remarks

This property is valid only if ICircularPatternFeatureData::BodyPattern is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ICircularPatternFeatureData.GetPatternFeatureCount`
- `ICircularPatternFeatureData.IGetPatternFeatureArray`
- `ICircularPatternFeatureData.ISetPatternFeatureArray`
- `ICircularPatternFeatureData.InstancesToVary`
