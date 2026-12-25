---
type: property
interface: ISurface
member: SphereParams
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
readonly: true
---

# ISurface.SphereParams

Gets the parameters of a spherical surface.

## Signature

```csharp
System.Object SphereParams {get;}
```

## Return Value

Array of doubles describing the parameters of a spherical surface

## Remarks

Returns an array of 4 doubles:

center.x

center.y

center.z

radius

The center and radius values are in meters.

## See Also

- `ISurface.IsSphere`
- `ISurface.ISphereParams`
