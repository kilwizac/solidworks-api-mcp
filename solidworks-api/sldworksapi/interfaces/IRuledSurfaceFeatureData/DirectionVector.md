---
type: property
interface: IRuledSurfaceFeatureData
member: DirectionVector
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IRuledSurfaceFeatureData.DirectionVector

Gets or sets the reference vector for this ruled-surface feature.

## Signature

```csharp
MathVector DirectionVector {get; set;}
```

## Return Value

Reference vector

## Remarks

This property is only available when IRuledSurfaceFeatureData::Type is set to swRuledSurfaceType_Sweep.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRuledSurfaceFeatureData.UseVector`
