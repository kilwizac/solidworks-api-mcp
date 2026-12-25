---
type: method
interface: IScaleFeatureData
member: GetScale
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IScaleFeatureData.GetScale

Gets the scale factor for this scale feature in x, y,and z directions.

## Signature

```csharp
void GetScale(out System.Double X, out System.Double Y, out System.Double Z, out System.Boolean Uniform)
```

## Parameters

- `X` (System.Double): X-direction scale factor
- `Y` (System.Double): Y-direction scale factor
- `Z` (System.Double): Z-direction scale factor
- `Uniform` (System.Boolean): True for uniform scaling, false for non-uniform scaling

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IScaleFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IScaleFeatureData.html)

## See Also

- `IScaleFeatureData.SetScale`
- `IScaleFeatureData.ScaleX`
- `IScaleFeatureData.ScaleY`
- `IScaleFeatureData.ScaleZ`
- `IScaleFeatureData.ScaleUniform`
- `IScaleFeatureData.IsUniform`
