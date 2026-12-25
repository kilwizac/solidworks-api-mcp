---
type: method
interface: ICoordinateSystemFeatureData
member: GetXAxisEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.GetXAxisEntitiesCount

Gets the number of entities for the x axis of this coordinate system feature.

## Signature

```csharp
System.Int32 GetXAxisEntitiesCount()
```

## Return Value

Number of entities for the x axis

## Remarks

Call this method before calling ICoordinateSystemFeatureData::IGetXAxisEntities to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Coordinate System Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Coordinate_System_Feature_Example_VB.htm)
- [Insert Coordinate System Feature at Center of Mass (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Coordinate_System_Feature_at_Center_of_Mass_Example_VB.htm)

## See Also

- `ICoordinateSystemFeatureData.ISetXAxisEntities`
- `ICoordinateSystemFeatureData.XAxisEntities`
- `ICoordinateSystemFeatureData.XFlipped`
- `ICoordinateSystemFeatureData.GetXAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetXAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetXAxisEntities`
