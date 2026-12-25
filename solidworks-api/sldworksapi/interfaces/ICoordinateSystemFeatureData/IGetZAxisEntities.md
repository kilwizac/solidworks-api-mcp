---
type: method
interface: ICoordinateSystemFeatureData
member: IGetZAxisEntities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.IGetZAxisEntities

Gets the entities for the z axis for this coordinate system feature.

## Signature

```csharp
System.Object IGetZAxisEntities(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of entities for the z axis

## Return Value

- in-process, unmanaged C++: Pointer to an an array of entities for the z axis

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ICoordinateSystemFeatureData::GetZAxisEntitiesCount before calling this method to get Count.

See SOLIDWORKS Help for a list of valid entities.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICoordinateSystemFeatureData.ISetXAxisEntities`
- `ICoordinateSystemFeatureData.ZAxisEntities`
- `ICoordinateSystemFeatureData.ZFlipped`
- `ICoordinateSystemFeatureData.GetZAxisEntitiesCount`
- `ICoordinateSystemFeatureData.GetZAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetZAxisEntitiesTypes`
