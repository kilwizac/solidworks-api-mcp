---
type: property
interface: ISurface
member: IConeParams
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
readonly: true
---

# ISurface.IConeParams

Gets the parameters of a conical surface.

## Signature

```csharp
System.Double IConeParams {get;}
```

## Return Value

Array of doubles describing the parameters of a conical surface

## Remarks

Returns an array of 8 doubles:
- origin.x
- origin.y
- origin.z
- axis.x
- axis.y
- axis.z
- radius
- half angle

The half angle, origin, and radius parameters are in meters.

## See Also

- `ISurface.ConeParams`
- `ISurface.IsCone`
