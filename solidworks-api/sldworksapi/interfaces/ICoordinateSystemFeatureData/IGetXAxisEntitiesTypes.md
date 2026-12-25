---
type: method
interface: ICoordinateSystemFeatureData
member: IGetXAxisEntitiesTypes
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.IGetXAxisEntitiesTypes

Gets the x-axis type of entities.

## Signature

```csharp
System.Int32 IGetXAxisEntitiesTypes()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of longs representing the x-axis type of entities as defined by swSelectType_e
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICoordinateSystemFeatureData.GetXAxisEntitiesCount`
- `ICoordinateSystemFeatureData.GetXAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetXAxisEntities`
- `ICoordinateSystemFeatureData.ISetXAxisEntities`
- `ICoordinateSystemFeatureData.XAxisEntities`
- `ICoordinateSystemFeatureData.XFlipped`
