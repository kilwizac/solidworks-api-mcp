---
type: method
interface: ICoordinateSystemFeatureData
member: GetZAxisEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.GetZAxisEntitiesCount

Gets the number of entities for the z axis for this coordinate system feature.

## Signature

```csharp
System.Int32 GetZAxisEntitiesCount()
```

## Return Value

Number of entities for the z axis

## Remarks

Call this method before calling ICoordinateSystemFeatureData::IGetZAxisEntities to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Coordinate System Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Coordinate_System_Feature_Example_VB.htm)

## See Also

- `ICoordinateSystemFeatureData.ISetZAxisEntities`
- `ICoordinateSystemFeatureData.ZAxisEntities`
- `ICoordinateSystemFeatureData.ZFlipped`
- `ICoordinateSystemFeatureData.GetZAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetZAxisEntities`
- `ICoordinateSystemFeatureData.IGetZAxisEntitiesTypes`
