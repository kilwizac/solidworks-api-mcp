---
type: method
interface: IMoveFaceFeatureData
member: SetFromEntity
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.SetFromEntity

Sets the entity from which the face of the Move Face feature is translated.

## Signature

```csharp
void SetFromEntity(System.Object FromEntity)
```

## Parameters

- `FromEntity` (System.Object): Face, plane, or surface from which the face of the Move Face feature is translated

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IMoveFaceFeatureData.GetEndConditionEntity`
- `IMoveFaceFeatureData.SetEndConditionEntity`
- `IMoveFaceFeatureData.EndCondition`
