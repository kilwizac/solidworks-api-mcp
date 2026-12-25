---
type: property
interface: IRuledSurfaceFeatureData
member: UseVector
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IRuledSurfaceFeatureData.UseVector

Gets or sets whether or not use a reference vector for this ruled-surface feature.

## Signature

```csharp
System.Boolean UseVector {get; set;}
```

## Return Value

True to use a reference vector, false to not

## Remarks

This property is only available when IRuledSurfaceFeatureData::Type is set to swRuledSurfaceType_Sweep.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRuledSurfaceFeatureData.DirectionVector`
