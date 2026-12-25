---
type: method
interface: IScaleFeatureData
member: SetScale
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IScaleFeatureData.SetScale

Sets the scale factor for this scale feature in the x, y,and z directions.

## Signature

```csharp
void SetScale(System.Double X, System.Double Y, System.Double Z, System.Boolean Uniform)
```

## Parameters

- `X` (System.Double): X-direction scale factor
- `Y` (System.Double): Y-direction scale factor
- `Z` (System.Double): Z-direction scale factor
- `Uniform` (System.Boolean): True for uniform scaling, false for non-uniform scaling

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IScaleFeatureData.GetScale`
- `IScaleFeatureData.IsUniform`
- `IScaleFeatureData.ScaleUniform`
- `IScaleFeatureData.ScaleX`
- `IScaleFeatureData.ScaleY`
- `IScaleFeatureData.ScaleZ`
