---
type: method
interface: ICavityFeatureData
member: SetScale
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ICavityFeatureData.SetScale

Sets the values by which to scale this cavity feature.

## Signature

```csharp
void SetScale(System.Double Xscale, System.Double YScale, System.Double ZScale)
```

## Parameters

- `Xscale` (System.Double): Scaling value for the x direction
- `YScale` (System.Double): Scaling value for the y direction
- `ZScale` (System.Double): Scaling value for the z direction

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `ICavityFeatureData.GetScale`
- `ICavityFeatureData.ScaleType`
- `ICavityFeatureData.UniformScale`
- `ICavityFeatureData.UseUniformScale`
