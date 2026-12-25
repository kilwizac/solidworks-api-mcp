---
type: property
interface: ICurveDrivenPatternFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: true
---

# ICurveDrivenPatternFeatureData.FeatureScopeBodies

Gets the bodies in this multibody part that are affected by this curve-driven pattern feature.

## Signature

```csharp
System.Object FeatureScopeBodies {get;}
```

## Return Value

Array of bodies to be affected

## Remarks

This property is valid only if ICurveDrivenPatternFeatureData::GeometryPattern is true.

Call ICurveDrivenPatternFeatureData::SetFeatureScope to set this property.

For more information, see the Curve Driven Patterns and the Curve Driven Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
