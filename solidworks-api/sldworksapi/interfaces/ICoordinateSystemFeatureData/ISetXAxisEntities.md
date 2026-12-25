---
type: method
interface: ICoordinateSystemFeatureData
member: ISetXAxisEntities
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.ISetXAxisEntities

Sets the entities for the x axis of this coordinate system feature.

## Signature

```csharp
void ISetXAxisEntities(System.Int32 Count, ref System.Object EntArray)
```

## Parameters

- `Count` (System.Int32): Number of entities for the x axis
- `EntArray` (System.Object):

  - in-process, unmanaged C++: Pointer to an an array of entities for the x axis

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See SOLIDWORKS Help for a list of valid entities.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICoordinateSystemFeatureData.GetXAxisEntitiesCount`
- `ICoordinateSystemFeatureData.IGetXAxisEntities`
- `ICoordinateSystemFeatureData.XAxisEntities`
- `ICoordinateSystemFeatureData.XFlipped`
- `ICoordinateSystemFeatureData.GetXAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetXAxisEntitiesTypes`
