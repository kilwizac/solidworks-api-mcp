---
type: method
interface: IBomTableAnnotation
member: Dissolve
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP5
categories: [dimensions]
---

# IBomTableAnnotation.Dissolve

Dissolves into individual components the subassembly or weldment at the specified row index of this BOM table annotation.

## Signature

```csharp
System.Boolean Dissolve(System.Int32 RowIndex)
```

## Parameters

- `RowIndex` (System.Int32): 1-based row index of the subassembly or weldment to dissolve

## Return Value

True if the subassembly or weldment is dissolved, false if not

## Availability

SOLIDWORKS 2012 SP5, Revision Number 20.5

## Examples

- [Dissolve Subassembly in a BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_VB.htm)
- [Dissolve Subassembly in a BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_VBNET.htm)
- [Dissolve Subassembly in a BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_CSharp.htm)

## See Also

- `IBomTableAnnotation.RestoreRestructuredComponents`
- `IBomTableAnnotation.Collapse`
- `IBomTableAnnotation.Expand`
