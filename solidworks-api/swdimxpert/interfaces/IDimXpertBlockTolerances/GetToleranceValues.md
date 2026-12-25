---
type: method
interface: IDimXpertBlockTolerances
member: GetToleranceValues
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertBlockTolerances.GetToleranceValues

Gets block tolerance settings for a given document.

## Signature

```csharp
System.Boolean GetToleranceValues(out System.Double Linear1, out System.Int32 Linear1Prec, out System.Double Linear2, out System.Int32 Linear2Prec, out System.Double Linear3, out System.Int32 Linear3Prec, out System.Double Angular)
```

## Parameters

- `Linear1` (System.Double): Length unit dimension for Tolerance 1
- `Linear1Prec` (System.Int32): Number of decimal places for Tolerance 1
- `Linear2` (System.Double): Length unit dimension for Tolerance 2
- `Linear2Prec` (System.Int32): Number of decimal places for Tolerance 2
- `Linear3` (System.Double): Length unit dimension for Tolerance 3
- `Linear3Prec` (System.Int32): Number of decimal places for Tolerance 3
- `Angular` (System.Double): Angular unit dimensions

## Return Value

True if the method call is successful; false otherwise

## Remarks

This method gets the DimXpert block tolerance values that are set in the SOLIDWORKS System Options and Document Properties dialog (Tools > Options > Document Properties > DimXpert).

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Block Tolerance Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Block_Tolerance_Example_VB.htm)
- [Get DimXpert Block Tolerance Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Block_Tolerance_Example_VBNET.htm)
