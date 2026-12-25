---
type: method
interface: ISurface
member: MakeIsoCurve
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [documents]
---

# ISurface.MakeIsoCurve

Creates an untrimmed curve using the specified surface parameter.

## Signature

```csharp
System.Object MakeIsoCurve(System.Boolean UorV, System.Double UvValue)
```

## Parameters

- `UorV` (System.Boolean): True to specify v, false to specify u
- `UvValue` (System.Double): U or v value

## Return Value

Curve

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `ISurface.IMakeIsoCurve`
- `ISurface.IMakeIsoCurves`
- `ISurface.MakeIsoCurves`
- `ISurface.IGetMakeIsoCurvesCount`
