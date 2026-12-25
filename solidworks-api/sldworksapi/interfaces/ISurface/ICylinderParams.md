---
type: property
interface: ISurface
member: ICylinderParams
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
readonly: true
---

# ISurface.ICylinderParams

Gets the parameters of a cylindrical surface.

## Signature

```csharp
System.Double ICylinderParams {get;}
```

## Return Value

Array of doubles describing the parameters of a cylindrical surface

## Remarks

Returns an array of 7 doubles:
- origin.x
- origin.y
- origin.z
- axis.x
- axis.y
- axis.z
- radius

The origin and radius parameters are in meters.

## See Also

- `ISurface.CylinderParams`
- `ISurface.IsCylinder`
