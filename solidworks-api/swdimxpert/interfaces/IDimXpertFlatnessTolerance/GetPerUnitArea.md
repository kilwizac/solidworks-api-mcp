---
type: method
interface: IDimXpertFlatnessTolerance
member: GetPerUnitArea
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertFlatnessTolerance.GetPerUnitArea

Gets the per unit area for this flatness tolerance.

## Signature

```csharp
System.Boolean GetPerUnitArea(out System.Boolean Enabled, out System.Double Length, out System.Double Width, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `Enabled` (System.Boolean): True if enabled; false otherwise
- `Length` (System.Double): Length of the area
- `Width` (System.Double): Width of the area
- `I` (System.Double): I component of the unit vector
- `J` (System.Double): J component of the unit vector
- `K` (System.Double): K component of the unit vector

## Return Value

True if the method call was successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VB.htm)
- [Get DimXpert Tolerance Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VBNET.htm)
