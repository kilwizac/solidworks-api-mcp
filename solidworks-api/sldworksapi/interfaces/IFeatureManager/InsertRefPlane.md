---
type: method
interface: IFeatureManager
member: InsertRefPlane
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.InsertRefPlane

Inserts a constraint-based reference plane using the selected reference entities.

## Signature

```csharp
System.Object InsertRefPlane(System.Int32 FirstConstraint, System.Double FirstConstraintAngleOrDistance, System.Int32 SecondConstraint, System.Double SecondConstraintAngleOrDistance, System.Int32 ThirdConstraint, System.Double ThirdConstraintAngleOrDistance)
```

## Parameters

- `FirstConstraint` (System.Int32): First constraint as defined in swRefPlaneReferenceConstraints_e
- `FirstConstraintAngleOrDistance` (System.Double): Angle or distance of the first constraint
- `SecondConstraint` (System.Int32): Second constraint as defined in swRefPlaneReferenceConstraints_e
- `SecondConstraintAngleOrDistance` (System.Double): Angle or distance of the second constraint
- `ThirdConstraint` (System.Int32): Third constraint as defined in swRefPlaneReferenceConstraints_e
- `ThirdConstraintAngleOrDistance` (System.Double): Angle or distance of the third constraint

## Return Value

Reference plane

## Remarks

Before calling this method, you must have selected the reference entities using these marks with IModelDocExtension::SelectByID2:
- 0 = First reference entity
- 1 = Second reference entity
- 2 = Third reference entity

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert Reference Plane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_CSharp.htm)
- [Insert Reference Plane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_VBNET.htm)
- [Insert Reference Plane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_VB.htm)
- [Insert Fill-surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_CSharp.htm)
- [Insert Fill-surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VBNET.htm)
- [Insert Fill-surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VB.htm)

## See Also

- `IRefPlane`
- `IRefPlaneFeatureData`
