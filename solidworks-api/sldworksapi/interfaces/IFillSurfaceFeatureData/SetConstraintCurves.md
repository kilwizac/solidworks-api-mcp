---
type: method
interface: IFillSurfaceFeatureData
member: SetConstraintCurves
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFillSurfaceFeatureData.SetConstraintCurves

Sets the entities for the constraint curves.

## Signature

```csharp
void SetConstraintCurves(System.Object ConstraintVar)
```

## Parameters

- `ConstraintVar` (System.Object):

  Array of entities to use to constrain the surface; valid entities are:
  - Edges
  - Sketches

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFillSurfaceFeatureData.GetConstraintCurves`
- `IFillSurfaceFeatureData.GetConstraintCurvesCount`
- `IFillSurfaceFeatureData.IGetConstraintCurves`
- `IFillSurfaceFeatureData.ISetConstraintCurves`
