---
type: property
interface: IBoundaryBossFeatureData
member: TrimByD1
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IBoundaryBossFeatureData.TrimByD1

Gets whether to trim surfaces in Direction 1 when curves do not form a closed boundary feature.

## Signature

```csharp
System.Boolean TrimByD1 {get; set;}
```

## Return Value

True to trim surfaces in Direction 1 when curves do not form a closed boundary feature, false to not

## Remarks

This property is only available when curves exist in both Direction 1 and Direction 2.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.D1Curves`
- `IBoundaryBossFeatureData.D2Curves`
