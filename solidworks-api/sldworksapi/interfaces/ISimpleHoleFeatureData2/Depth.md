---
type: property
interface: ISimpleHoleFeatureData2
member: Depth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISimpleHoleFeatureData2.Depth

Gets or sets the depth of this simple hole feature.

## Signature

```csharp
System.Double Depth {get; set;}
```

## Return Value

Hole depth

## Remarks

This property only supports getting the depth of a blind hole. To get the depth of holes with other types of end conditions, you could:
- use IExtrudeFeatureData2::GetDepth to get the length of the extrusion.
- analyze the curves and edges of the hole to get the depth or thickness of it at a specific point.
- use ISimpleHoleFeatureData2::SurfaceOffset for a hole with a depth that is offset from the surface.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
