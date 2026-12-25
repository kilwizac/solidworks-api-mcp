---
type: method
interface: IExtrudeFeatureData2
member: GetFromEntity
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IExtrudeFeatureData2.GetFromEntity

Gets the entity and its type from which the extrusion was created.

## Signature

```csharp
void GetFromEntity(out System.Object FromEntity, out System.Int32 Type)
```

## Parameters

- `FromEntity` (System.Object):

  Entity from which the extrusion was created:
  - Surface
  - Face
  - Plane
  - Vertex
  - Sketch point
- `Type` (System.Int32): Type of entity from which to create the extrusion as defined in swSelectType_e

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IExtrudeFeatureData2.FromType`
- `IExtrudeFeatureData2.SetFromEntity`
