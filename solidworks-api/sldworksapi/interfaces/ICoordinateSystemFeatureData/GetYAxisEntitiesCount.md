---
type: method
interface: ICoordinateSystemFeatureData
member: GetYAxisEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.GetYAxisEntitiesCount

Gets the number of entities for the y axis of this coordinate system feature.

## Signature

```csharp
System.Int32 GetYAxisEntitiesCount()
```

## Return Value

Number of entities for the y axis

## Remarks

Call this method before calling ICoordinateSystemFeatureData::IGetYAxisEntities to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Coordinate System Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Coordinate_System_Feature_Example_VB.htm)

## See Also

- `ICoordinateSystemFeatureData.ISetYAxisEntities`
- `ICoordinateSystemFeatureData.YAxisEntities`
- `ICoordinateSystemFeatureData.YFlipped`
- `ICoordinateSystemFeatureData.IGetYAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.GetYAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetYAxisEntities`
