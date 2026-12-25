---
type: method
interface: IFeatureManager
member: IInsertReferencePoint
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.IInsertReferencePoint

Creates the geometry for the reference points based on any of these selected entities: edges, faces, planes, vertices, or sketch geometry.

## Signature

```csharp
Feature IInsertReferencePoint(System.Int32 NRefPointType, System.Int32 NRefPointAlongCurveType, System.Double DDistance_or_Percent, System.Int32 NumberOfRefPoints)
```

## Parameters

- `NRefPointType` (System.Int32): Type of reference point as defined by swRefPointType_e
- `NRefPointAlongCurveType` (System.Int32): Distance, percentage, or evenly distributed as defined by swRefPointAlongCurveType_e
- `DDistance_or_Percent` (System.Double): Distance at which to create the reference point on the selected entities or percentage of the length of the selected entities at which to create the reference point if nRefPointAlongCurveType is swRefPointAlongCurveDistance or swRefPointAlongCurvePercentage, respectively
- `NumberOfRefPoints` (System.Int32): Number of reference points to create and evenly distribute on the selected entities if swRefPointAlongCurveType is swRefPointAlongCurveEvenlyDistributed

## Return Value

Pointer to the IFeature object

## Remarks

This method creates one or more reference point features and adds them to the FeatureManager design tree. If the reference point feature is not created, a NULL value is returned.

The NumberOfRefPoints argument must contain a value of 1 to successfully create one reference point feature. Use the NumberOfRefPoints value to allocate memory for the return value array.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeatureManager.InsertReferencePoint`
- `IRefPointFeatureData`
- `IFeatureManager.EditReferencePoint`
