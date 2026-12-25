---
type: method
interface: ISurfaceRadiateFeatureData
member: ISetRadiatedEntities
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
---

# ISurfaceRadiateFeatureData.ISetRadiatedEntities

Sets the radiated entities for this surface radiate feature.

## Signature

```csharp
void ISetRadiatedEntities(System.Int32 Count, ref System.Object DispArr)
```

## Parameters

- `Count` (System.Int32): Number of radiated entities
- `DispArr` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of radiated entities of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `ISurfaceRadiateFeatureData.GetRadiatedEntitiesCount`
- `ISurfaceRadiateFeatureData.IGetRadiatedEntities`
- `ISurfaceRadiateFeatureData.RadiatedEntities`
