---
type: method
interface: ISurface
member: CreateNewCurve
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ISurface.CreateNewCurve

Creates a new empty curve for the part.

## Signature

```csharp
System.Object CreateNewCurve()
```

## Return Value

Newly created curve

## Remarks

The intention is that with a handle on such (initially empty) curves, appropriate construction can be called that eventually amounts to non-trivial objects.

## See Also

- `ISurface.ICreateNewCurve`
- `ISurface.MakeIsoCurve`
- `ISurface.MakeIsoCurves`
- `ISurface.IMakeIsoCurve`
- `ISurface.IMakeIsoCurves`
- `ICurve.CreateTrimmedCurve2`
