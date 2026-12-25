---
type: property
interface: ICurveDrivenPatternFeatureData
member: D2Direction
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ICurveDrivenPatternFeatureData.D2Direction

Gets or sets Direction 2 of this bidirectional curve-driven pattern feature.

## Signature

```csharp
System.Object D2Direction {get; set;}
```

## Return Value

Pattern direction entity

## Remarks

The pattern direction can be a curve, edge, sketch entity, or a sketch. You must pre-select the Direction 2 entity using selection Mark = 2 before creating the feature definition. Use this property only when editing the pattern feature.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICurveDrivenPatternFeatureData.D1Direction`
- `ICurveDrivenPatternFeatureData.Dir2Specified`
