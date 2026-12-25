---
type: property
interface: ILinearPatternFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: true
---

# ILinearPatternFeatureData.FeatureScopeBodies

Gets the bodies in this multibody part to be affected by this linear pattern feature.

## Signature

```csharp
System.Object FeatureScopeBodies {get;}
```

## Return Value

Array of bodies to be affected

## Remarks

This property is valid only if ILinearPatternFeatureData::GeometryPattern is true.

Call ILinearPatternFeatureData::SetFeatureScope to set this property.

For more information, see the Linear Patterns and the Linear Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
