---
type: property
interface: ISplitLineFeatureData
member: Angle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ISplitLineFeatureData.Angle

Gets or sets the angle by which to project the split line feature.

## Signature

```csharp
System.Double Angle {get; set;}
```

## Return Value

Angle in radians by which to project the split line feature

## Remarks

This property is valid only if ISplitLineFeatureData::GetType is set to swSplitLineFeatureType_e.swSplitLineFeatureType_Draft.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.SplitType`
