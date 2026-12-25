---
type: property
interface: IBoundaryBossFeatureData
member: FeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: true
---

# IBoundaryBossFeatureData.FeatureScopeBodiesCount

Gets the number of bodies that this boundary feature affects in a multibody part.

## Signature

```csharp
System.Int32 FeatureScopeBodiesCount {get;}
```

## Return Value

Number of bodies

## Remarks

This property is only available when IBoundaryBossFeatureData::FeatureScope is true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.FeatureScopeBodies`
- `IBoundaryBossFeatureData.AutoSelect`
