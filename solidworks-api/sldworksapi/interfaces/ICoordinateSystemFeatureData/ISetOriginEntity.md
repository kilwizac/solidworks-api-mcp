---
type: method
interface: ICoordinateSystemFeatureData
member: ISetOriginEntity
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# ICoordinateSystemFeatureData.ISetOriginEntity

Sets the entity for the origin of this coordinate feature data.

## Signature

```csharp
void ISetOriginEntity(System.Object Ent)
```

## Parameters

- `Ent` (System.Object): Entity for origin

## Remarks

See SOLIDWORKS Help for a list of valid entities.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICoordinateSystemFeatureData.IGetOriginEntity`
- `ICoordinateSystemFeatureData.OriginEntity`
- `ICoordinateSystemFeatureData.GetOriginEntityType`
- `ICoordinateSystemFeatureData.IGetOriginEntityType`
