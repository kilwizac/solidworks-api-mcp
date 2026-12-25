---
type: property
interface: ICoordinateSystemFeatureData
member: OriginEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
readonly: false
---

# ICoordinateSystemFeatureData.OriginEntity

Gets or sets the entity for the origin of this coordinate system feature.

## Signature

```csharp
System.Object OriginEntity {get; set;}
```

## Return Value

Entity for the origin

## Remarks

See SOLIDWORKS Help for a list of valid entities.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Coordinate System Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Coordinate_System_Feature_Example_VB.htm)
- [Insert Coordinate System Feature at Center of Mass (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Coordinate_System_Feature_at_Center_of_Mass_Example_VB.htm)

## See Also

- `ICoordinateSystemFeatureData.IGetOriginEntity`
- `ICoordinateSystemFeatureData.ISetOriginEntity`
- `ICoordinateSystemFeatureData.GetOriginEntityType`
- `ICoordinateSystemFeatureData.IGetOriginEntityType`
