---
type: property
interface: ICircularPatternFeatureData
member: VarySketch
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, sketches]
readonly: false
---

# ICircularPatternFeatureData.VarySketch

Gets or sets whether to allow pattern instances of a seed sketch to vary in relation to the base part in this circular pattern.

## Signature

```csharp
System.Boolean VarySketch {get; set;}
```

## Return Value

True to allow the pattern instances of a seed sketch to vary in relation to enclosing geometry, false to not

## Remarks

This property is valid only when creating a pattern from a seed sketch.

The seed sketch has:
- An enclosing boundary of base geometry.
- Fully defined relations.
- Dimensions only for measurements that will not vary in the pattern instances.
- A driving dimension that is used to specify the direction of the circular pattern.

If this property is true:
- Specify ICircularPatternFeatureData::Axis with a driving dimension of the seed sketch.
- Pattern instances vary with and are constrained by the enclosing geometry.

See the SOLIDWORKS Help > Parts and Features > Features > Patterns and Mirroring > Control and Modify Patterns > Vary Sketch topic.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
