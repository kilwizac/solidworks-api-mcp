---
type: method
interface: ICoordinateSystemFeatureData
member: IGetZAxisEntitiesTypes
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.IGetZAxisEntitiesTypes

Gets the z-axis type of entities.

## Signature

```csharp
System.Int32 IGetZAxisEntitiesTypes()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of longs representing the z-axis type of entities as defined by swSelectType_e
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2009 FCS, revision Number 17.0

## See Also

- `ICoordinateSystemFeatureData.GetZAxisEntitiesCount`
- `ICoordinateSystemFeatureData.GetZAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetZAxisEntities`
- `ICoordinateSystemFeatureData.ISetZAxisEntities`
- `ICoordinateSystemFeatureData.ZAxisEntities`
- `ICoordinateSystemFeatureData.ZFlipped`
