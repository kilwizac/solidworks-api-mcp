---
type: property
interface: IFillPatternFeatureData
member: PatternLayoutPolygonSides
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.PatternLayoutPolygonSides

Gets or sets the number of sides in the polygonal layout of this fill pattern feature.

## Signature

```csharp
System.Int32 PatternLayoutPolygonSides {get; set;}
```

## Return Value

Number of sides in the polygonal layout of this fill pattern

## Remarks

This property is valid only if IFillPatternFeatureData::PatternLayoutType = swPatternLayoutType_e.swPatternLayoutPolygon.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the IFillPatternFeatureData example.
