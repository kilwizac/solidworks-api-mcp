---
type: method
interface: ICoordinateSystemFeatureData
member: GetZAxisEntitiesTypes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.GetZAxisEntitiesTypes

Gets the z-axis type of entities.

## Signature

```csharp
System.Object GetZAxisEntitiesTypes()
```

## Return Value

Array of longs or integers (see Long vs. Integer) representing the z-axis type of entities as defined by swSelectType_e

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICoordinateSystemFeatureData.GetZAxisEntitiesCount`
- `ICoordinateSystemFeatureData.IGetZAxisEntities`
- `ICoordinateSystemFeatureData.IGetZAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.ISetZAxisEntities`
- `ICoordinateSystemFeatureData.ZAxisEntities`
- `ICoordinateSystemFeatureData.ZFlipped`
