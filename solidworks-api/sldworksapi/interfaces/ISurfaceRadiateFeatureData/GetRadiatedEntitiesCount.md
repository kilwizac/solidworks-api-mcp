---
type: method
interface: ISurfaceRadiateFeatureData
member: GetRadiatedEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
---

# ISurfaceRadiateFeatureData.GetRadiatedEntitiesCount

Gets the number of radiated entities for this surface radiate feature.

## Signature

```csharp
System.Int32 GetRadiatedEntitiesCount()
```

## Return Value

Number of radiated entities

## Remarks

Call this method before calling ISurfaceRadiateFeatureData::IGetRadiatedEntities to get the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus SP2 and later

## Examples

- [ISurfaceRadiateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfaceRadiateFeatureData.html)

## See Also

- `ISurfaceRadiateFeatureData.ISetRadiatedEntities`
- `ISurfaceRadiateFeatureData.RadiatedEntities`
