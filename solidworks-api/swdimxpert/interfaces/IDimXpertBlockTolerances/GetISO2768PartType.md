---
type: method
interface: IDimXpertBlockTolerances
member: GetISO2768PartType
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [parts]
---

# IDimXpertBlockTolerances.GetISO2768PartType

Gets the ISO 2768 part type of this DimXpert block tolerance.

## Signature

```csharp
System.Boolean GetISO2768PartType(out swDimXpertISO2768PartType_e Type)
```

## Parameters

- `Type` (swDimXpertISO2768PartType_e): ISO 2768 part type of this DimXpert block tolerance as defined in swDimXpertISO2768PartType_e

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Block Tolerance Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Block_Tolerance_Example_VB.htm)
- [Get DimXpert Block Tolerance Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Block_Tolerance_Example_VBNET.htm)
