---
type: property
interface: IPartingSurfaceFeatureData
member: TransitionDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IPartingSurfaceFeatureData.TransitionDistance

Gets or sets the distance to set between adjacent edges for this parting surface feature.

## Signature

```csharp
System.Double TransitionDistance {get; set;}
```

## Return Value

Distance

## Remarks

This property is only available when IPartingSurfaceFeatureData::TransitionType is set to swPartingSurfaceSmoothngType_e.swPartingSurfaceSmooth.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
