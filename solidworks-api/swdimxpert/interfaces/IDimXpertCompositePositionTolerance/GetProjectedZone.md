---
type: method
interface: IDimXpertCompositePositionTolerance
member: GetProjectedZone
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertCompositePositionTolerance.GetProjectedZone

Gets the projected zone value of this DimXpert composite position tolerance.

## Signature

```csharp
System.Boolean GetProjectedZone(out System.Boolean Enabled, out System.Double Value)
```

## Parameters

- `Enabled` (System.Boolean): True if projected zone is in effect; false otherwise
- `Value` (System.Double): Projected zone value

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance3 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance3_Example_VB.htm)
- [Get DimXpert Tolerance3 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance3_Example_VBNET.htm)
