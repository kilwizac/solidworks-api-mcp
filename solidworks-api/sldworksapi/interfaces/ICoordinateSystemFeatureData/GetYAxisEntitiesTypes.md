---
type: method
interface: ICoordinateSystemFeatureData
member: GetYAxisEntitiesTypes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.GetYAxisEntitiesTypes

Gets the y-axis type of entities.

## Signature

```csharp
System.Object GetYAxisEntitiesTypes()
```

## Return Value

Array of longs or integers (see Long vs. Integer) representing the y-axis type of entities as defined by swSelectType_e

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICoordinateSystemFeatureData.GetYAxisEntitiesCount`
- `ICoordinateSystemFeatureData.IGetYAxisEntities`
- `ICoordinateSystemFeatureData.IGetYAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.ISetYAxisEntities`
- `ICoordinateSystemFeatureData.YAxisEntities`
- `ICoordinateSystemFeatureData.YFlipped`
