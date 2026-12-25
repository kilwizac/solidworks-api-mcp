---
type: method
interface: IDimXpertDimensionTolerance
member: GetPlusAndMinusTolerance
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [dimensions]
---

# IDimXpertDimensionTolerance.GetPlusAndMinusTolerance

Gets the plus and minus tolerance values for this DimXpert dimension tolerance.

## Signature

```csharp
System.Boolean GetPlusAndMinusTolerance(out System.Double Plus, out System.Double Minus)
```

## Parameters

- `Plus` (System.Double): The plus value
- `Minus` (System.Double): The minus value

## Return Value

True if the method call was successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VB.htm)
- [Get DimXpert Tolerance Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VBNET.htm)
