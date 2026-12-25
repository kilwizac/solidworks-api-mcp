---
type: property
interface: ISurface
member: IPlaneParams
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
readonly: true
---

# ISurface.IPlaneParams

Gets the parameters of a planar surface.

## Signature

```csharp
System.Double IPlaneParams {get;}
```

## Return Value

Array of doubles describing the parameters of a planar surface

## Remarks

Returns an array of 6 double values:

normal.x

normal.y

normal.z

rootPoint.x

rootPoint.y

rootPoint.z

The rootPoint values are in meters.

## See Also

- `ISurface.PlaneParams`
- `ISurface.IsPlane`
