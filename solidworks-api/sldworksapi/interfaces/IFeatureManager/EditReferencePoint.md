---
type: method
interface: IFeatureManager
member: EditReferencePoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# IFeatureManager.EditReferencePoint

Edits the selected reference points.

## Signature

```csharp
System.Boolean EditReferencePoint(System.Int32 NRefPointType, System.Int32 NRefPointAlongCurveType, System.Double DDistance_or_Percent, System.Int32 NumberOfRefPoints)
```

## Parameters

- `NRefPointType` (System.Int32): Type of reference point as defined by swRefPointType_e
- `NRefPointAlongCurveType` (System.Int32): Distance, percentage, or evenly distributed as defined by swRefPointAlongCurveType_e
- `DDistance_or_Percent` (System.Double): Distance at which to create the reference point on the selected entities or percentage of the length of the selected entities at which to create the reference point if NRefPointAlongCurveType is swRefPointAlongCurveDistance or swRefPointAlongCurvePercentage, respectively
- `NumberOfRefPoints` (System.Int32): Number of reference points to create and evenly distribute on the selected entities if swRefPointAlongCurveType is swRefPointAlongCurveEvenlyDistributed

## Return Value

True if the operation succeeds, false if not

## Remarks

A reference point is a feature. To programatically create a reference point feature, you can use IFeatureManager::InsertReferencePoint or IFeatureManager::IInsertReferencePoint.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IRefPointFeatureData`
