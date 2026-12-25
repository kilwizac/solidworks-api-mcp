---
type: method
interface: IMoveFaceFeatureData
member: GetEndConditionEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.GetEndConditionEntity

Gets the entity to which the Move Face feature is translated.

## Signature

```csharp
System.Object GetEndConditionEntity()
```

## Return Value

Body, face, plane, surface, or vertex to which the face of the Move Face feature is translated (see Remarks)

## Remarks

The type of entity depends on the type of end condition.

| End condition | Type of entity |
|---|---|
| Up To Vertex | Vertex |
| Up To Surface or Offset From Surface | Face, plane, or surface |
| Up To Body | Body or surface |

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IMoveFaceFeatureData.SetEndConditionEntity`
- `IMoveFaceFeatureData.GetFromEntity`
- `IMoveFaceFeatureData.SetFromEntity`
