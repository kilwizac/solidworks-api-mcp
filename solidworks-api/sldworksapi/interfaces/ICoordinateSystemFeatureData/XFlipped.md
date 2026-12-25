---
type: property
interface: ICoordinateSystemFeatureData
member: XFlipped
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
readonly: false
---

# ICoordinateSystemFeatureData.XFlipped

Gets or sets whether to flip the x axis of this coordinate system feature.

## Signature

```csharp
System.Boolean XFlipped {get; set;}
```

## Return Value

True to flip the x axis, false to not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Insert Coordinate System Feature at Center of Mass (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Coordinate_System_Feature_at_Center_of_Mass_Example_VB.htm)
- [Create Coordinate System Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Coordinate_System_Feature_Example_VB.htm)

## See Also

- `ICoordinateSystemFeatureData.GetXAxisEntitiesCount`
- `ICoordinateSystemFeatureData.IGetXAxisEntities`
- `ICoordinateSystemFeatureData.ISetXAxisEntities`
- `ICoordinateSystemFeatureData.XAxisEntities`
- `ICoordinateSystemFeatureData.GetXAxisEntitiesTypes`
- `ICoordinateSystemFeatureData.IGetXAxisEntitiesTypes`
