---
type: method
interface: ICoordinateSystemFeatureData
member: ISetZAxisEntities
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.ISetZAxisEntities

Sets the entities for the z axis of this coordinate system feature.

## Signature

```csharp
void ISetZAxisEntities(System.Int32 Count, ref System.Object EntArray)
```

## Parameters

- `Count` (System.Int32): Number of enties for the z axis
- `EntArray` (System.Object):

  - in-process, unmanaged C++: Pointer to an an array of entities for the z axis

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See SOLIDWORKS Help for a list of valid entities.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICoordinateSystemFeatureData.GetZAxisEntitiesCount`
- `ICoordinateSystemFeatureData.IGetZAxisEntities`
- `ICoordinateSystemFeatureData.ZAxisEntities`
- `ICoordinateSystemFeatureData.ZFlipped`
- `ICoordinateSystemFeatureData.GetZAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetZAxisEntitiesTypes`
