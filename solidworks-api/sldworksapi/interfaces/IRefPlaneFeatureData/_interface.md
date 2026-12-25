---
type: interface
interface: IRefPlaneFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IRefPlaneFeatureData

Allows access to reference plane feature data.

## Remarks

Before calling any of the methods and properties on this interface, you should determine the reference plane's type because some IRefPlaneFeatureData methods and properties only work with constraint-based reference planes and some only work with non-constrained reference planes. Use IRefPlaneFeatureData::Type2 to determine the type of reference plane.

If IRefPlaneFeatureData::Type2 returns swRefPlaneConstraintBase, then the reference plane is constraint based. To determine if a constraint-based reference plane has angle or offset distances references, call IRefPlaneFeatureData::Type:
- swRefPlaneAngle is returned for angle references.
- swRefPlaneDistance is returned for offset distance references.

Otherwise, the reference plane is not constraint based. Call IRefPlaneFeatureData::Type to determine its type.

NOTE: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not.

The following table shows which IRefPlaneFeatureData methods and properties to use with which types of reference planes.

| Method or property | Constraint-based | Constraint-based; with angle or offset distance; references | Not; constraint-based |
|---|---|---|---|
| AccessSelections | ? | ? | ? |
| GetSelectionsCount | ? | ? | ? |
| IAccessSelections | ? | ? | ? |
| IGetSelections | ? | ? | ? |
| ISetSelections | X | ? | ? |
| ReleaseSelectionAccess | ? | ? | ? |
| Angle | X | ? | ? |
| AngleOrDistance | ? | ? | X |
| AutoSize | X | ? | ? |
| Constraint | ? | ? | X |
| Distance | X | ? | ? |
| OriginOnCurve | X | ? | ? |
| ProjectionType | X | ? | ? |
| Reference | ? | ? | X |
| ReverseDirection | X | ? | ? |
| Selections | ?; (get only) | ? | ? |
| SolutionIndex | X | ? | ? |
| Type | X | ? | ? |
| Type2 | ? | ? | X |
| UseNormalPlane | X | ? | ? |

? = Yes
X = No

## Examples

- [Insert Reference Plane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_VB.htm)
- [Insert Reference Plane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_VBNET.htm)
- [Insert Reference Plane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_CSharp.htm)

## See Also

- `IRefPlane`

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
