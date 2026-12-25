---
type: method
interface: IDimXpertDimensionTolerance
member: GetUpperAndLowerLimit
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [dimensions]
---

# IDimXpertDimensionTolerance.GetUpperAndLowerLimit

Gets the upper and lower tolerance limits for this DimXpert dimension tolerance.

## Signature

```csharp
System.Boolean GetUpperAndLowerLimit(out System.Double Upper, out System.Double Lower)
```

## Parameters

- `Upper` (System.Double): Upper limit
- `Lower` (System.Double): Lower limit

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VB.htm)
- [Get DimXpert Tolerance Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance_Example_VBNET.htm)
