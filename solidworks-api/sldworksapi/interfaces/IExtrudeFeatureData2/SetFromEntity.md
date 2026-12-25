---
type: method
interface: IExtrudeFeatureData2
member: SetFromEntity
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IExtrudeFeatureData2.SetFromEntity

Sets the entity from which to create an extrusion.

## Signature

```csharp
void SetFromEntity(System.Object FromEntity)
```

## Parameters

- `FromEntity` (System.Object):

  Entity from which to create the extrusion:
  - Surface
  - Face
  - Plane
  - Vertex
  - Sketch point

## Remarks

You must also set the type of entity using IExtrudeFeatureData2::FromType.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IExtrudeFeatureData2.GetFromEntity`
