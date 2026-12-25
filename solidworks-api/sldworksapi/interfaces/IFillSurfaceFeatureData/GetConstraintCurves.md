---
type: method
interface: IFillSurfaceFeatureData
member: GetConstraintCurves
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFillSurfaceFeatureData.GetConstraintCurves

Gets the constraint curves for this fill-surface feature.

## Signature

```csharp
System.Object GetConstraintCurves(out System.Object TypeArr)
```

## Parameters

- `TypeArr` (System.Object):

  Array of types of entities used to constrain the surface as defined by swSelectType_e; valid entities are:
  - edges (swSelEDGES)
  - sketches (swSelSKETCHES)

## Return Value

Array of entities used as constraint curves

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFillSurfaceFeatureData.IGetConstraintCurves`
- `IFillSurfaceFeatureData.GetConstraintCurvesCount`
- `IFillSurfaceFeatureData.SetConstraintCurves`
- `IFillSurfaceFeatureData.ISetConstraintCurves`
