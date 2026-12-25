---
type: method
interface: IScaleFeatureData
member: GetBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IScaleFeatureData.GetBodiesCount

Gets the number of scaled bodies for this scale feature.

## Signature

```csharp
System.Int32 GetBodiesCount()
```

## Return Value

Number of bodies that are scaled

## Remarks

Call this method before calling IScaleFeatureDta::IGetBodies to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [IScaleFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IScaleFeatureData.html)

## See Also

- `IScaleFeatureData.IGetBodies`
- `IScaleFeatureData.ISetBodies`
- `IScaleFeatureData.Bodies`
