---
type: property
interface: ISketchPatternFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, sketches]
readonly: true
---

# ISketchPatternFeatureData.FeatureScopeBodies

Gets the bodies in this multibody part to be affected by this sketch-driven pattern feature.

## Signature

```csharp
System.Object FeatureScopeBodies {get;}
```

## Return Value

Array of bodies to be affected

## Remarks

This property is valid only if ISketchPatternFeatureData::GeometryPattern is true.

Call ISketchPatternFeatureData::SetFeatureScope to set this property.

For more information, see the Sketch Driven Patterns PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
