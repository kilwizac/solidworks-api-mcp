---
type: property
interface: ICircularPatternFeatureData
member: PatternBodyArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
readonly: false
---

# ICircularPatternFeatureData.PatternBodyArray

Gets or sets a list of bodies to pattern in a multibody part for this circular pattern feature.

## Signature

```csharp
System.Object PatternBodyArray {get; set;}
```

## Return Value

Array of bodies to pattern

## Remarks

This property is valid only if:
- you have a multilbody part,

- and -

- ICircularPatternFeatureData::BodyPattern is true.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ICircularPatternFeatureData.GetPatternBodyCount`
- `ICircularPatternFeatureData.IGetPatternBodyArray`
- `ICircularPatternFeatureData.ISetPatternBodyArray`
- `ICircularPatternFeatureData.BodyPattern`
