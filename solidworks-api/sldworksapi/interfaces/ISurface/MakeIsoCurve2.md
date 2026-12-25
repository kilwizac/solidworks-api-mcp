---
type: method
interface: ISurface
member: MakeIsoCurve2
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2013 SP5
categories: [documents]
---

# ISurface.MakeIsoCurve2

Creates an untrimmed curve on a surface using the specified u or v surface function parameter.

## Signature

```csharp
Curve MakeIsoCurve2(System.Boolean UorV, ref System.Double UvValue)
```

The help page gives `UvValue` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `UorV` (System.Boolean): True to specify the surface function's v parameter in UvValue, false to specify its u parameter
- `UvValue` (System.Double):

  | If UorV is... | Then UvValue is the surface function's... |
  |---|---|
  | True | V parameter |
  | False | U parameter |

## Return Value

Curve

## Remarks

This method supersedes the now obsolete ISurface::MakeIsoCurve by normalizing UvValue when it exceeds a specific value.

## Availability

SOLIDWORKS 2013 SP05, Revision Number 21.5

## Examples

- [Create Trimmed Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Return_Untrimmed_Curve_Example_VB.htm)
- [Create Trimmed Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Return_Untrimmed_Curve_Example_VBNET.htm)
- [Create Trimmed Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Return_Untrimmed_Curve_Example_CSharp.htm)

## See Also

- `ISurface.MakeIsoCurves`
- `ISurface.IMakeIsoCurves`
- `ISurface.IGetMakeIsoCurvesCount`
- `ISurface.IMakeIsoCurve`
- `ICurve.CreateTrimmedCurve2`
