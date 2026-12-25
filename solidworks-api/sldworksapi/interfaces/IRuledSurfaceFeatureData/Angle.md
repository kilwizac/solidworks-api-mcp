---
type: property
interface: IRuledSurfaceFeatureData
member: Angle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IRuledSurfaceFeatureData.Angle

Gets or sets the taper angle of this ruled-surface feature.

## Signature

```csharp
System.Double Angle {get; set;}
```

## Return Value

Angle in radians

## Remarks

This property is only available when IRuledSurfaceFeatureData::Type is set to swRuledSurfaceType_e.swRuledSurfaceType_TaperedToVector.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
