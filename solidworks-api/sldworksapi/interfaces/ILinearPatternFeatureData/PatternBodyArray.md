---
type: property
interface: ILinearPatternFeatureData
member: PatternBodyArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
readonly: false
---

# ILinearPatternFeatureData.PatternBodyArray

Gets or sets the seed bodies in this linear pattern feature.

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

- ILinearPatternFeatureData::BodyPattern is true.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ILinearPatternFeatureData.GetPatternBodyCount`
- `ILinearPatternFeatureData.IGetPatternBodyArray`
- `ILinearPatternFeatureData.ISetPatternBodyArray`
