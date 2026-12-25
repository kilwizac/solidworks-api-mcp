---
type: method
interface: ICurve
member: ReverseEvaluate
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# ICurve.ReverseEvaluate

Gets the U parameter for the given XYZ location on this curve.

## Signature

```csharp
System.Double ReverseEvaluate(System.Double PositionX, System.Double PositionY, System.Double PositionZ)
```

## Parameters

- `PositionX` (System.Double): X coordinate of this location on the curve
- `PositionY` (System.Double): Y coordinate of this location on the curve
- `PositionZ` (System.Double): Z coordinate of this location on the curve

## Return Value

U parameter value for this location on the curve

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get UV Parameters for XYZ Location (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_UV_Parameters_For_XYZ_Location_Example_VB.htm)
- [Get UV Parameters for XYZ Location (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_UV_Parameters_For_XYZ_Location_Example_VBNET.htm)
- [Get UV Parameters for XYZ Location (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_UV_Parameters_For_XYZ_Location_Example_CSharp.htm)

## See Also

- `IFace2.ReverseEvaluate`
- `IFace2.IReverseEvaluate`
