---
type: method
interface: IDimXpertCompoundWidthFeature
member: GetNominalCompoundWidth
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundWidthFeature.GetNominalCompoundWidth

Gets various attributes for this DimXpert compound width.

## Signature

```csharp
System.Boolean GetNominalCompoundWidth(out System.Double Width, out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `Width` (System.Double): Width of the feature
- `X` (System.Double): X-coordinate of the width
- `Y` (System.Double): Y-coordinate of the width
- `Z` (System.Double): Z-coordinate of the width
- `I` (System.Double): I component of the direction vector of the width
- `J` (System.Double): J component of the direction vector of the width
- `K` (System.Double): K component of the direction vector of the width

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get and Set Size Dimension Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Size_Dimension_Example_CSharp.htm)
- [Get and Set Size Dimension Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Size_Dimension_Example_VBNET.htm)
- [Get and Set Size Dimension Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Size_Dimension_Example_VB.htm)
- [Get DimXpert Width And Best Fit Plane Features Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Width_And_BestFitPlane_Features_Example_VB.htm)
- [Get DimXpert Width And Best Fit Plane Features Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Width_And_BestFitPlane_Features_Example_VBNET.htm)
