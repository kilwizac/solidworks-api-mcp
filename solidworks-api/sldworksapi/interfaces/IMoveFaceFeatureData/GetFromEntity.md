---
type: method
interface: IMoveFaceFeatureData
member: GetFromEntity
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.GetFromEntity

Gets the entity from which the face of the Move Face feature is translated.

## Signature

```csharp
void GetFromEntity(out System.Object FromEntity, out System.Int32 Type)
```

## Parameters

- `FromEntity` (System.Object): Face, plane, or surface from which the face of the Move Face feature is translated
- `Type` (System.Int32): Type of end condition as defined in swEndConditions_e

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IMoveFaceFeatureData.SetFromEntity`
- `IMoveFaceFeatureData.GetEndConditionEntity`
- `IMoveFaceFeatureData.SetEndConditionEntity`
- `IMoveFaceFeatureData.EndCondition`
