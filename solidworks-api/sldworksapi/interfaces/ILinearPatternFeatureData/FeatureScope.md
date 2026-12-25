---
type: property
interface: ILinearPatternFeatureData
member: FeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: true
---

# ILinearPatternFeatureData.FeatureScope

Gets which bodies in this multibody part are affected by this linear pattern feature.

## Signature

```csharp
System.Boolean FeatureScope {get;}
```

## Return Value

True to specify affected bodies, false to apply the pattern to all bodies every time the feature regenerates

## Remarks

This property is valid only if ILinearPatternFeatureData::GeometryPattern is true.

Call ILinearPatternFeatureData::SetFeatureScope to set this property.

For more information, see the Linear Patterns and the Linear Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
