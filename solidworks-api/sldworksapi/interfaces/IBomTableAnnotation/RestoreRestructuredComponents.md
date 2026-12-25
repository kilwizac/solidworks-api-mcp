---
type: method
interface: IBomTableAnnotation
member: RestoreRestructuredComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP5
categories: [dimensions]
---

# IBomTableAnnotation.RestoreRestructuredComponents

Restores the previously dissolved subassembly or weldment at the specified row index of this BOM table annotation.

## Signature

```csharp
System.Boolean RestoreRestructuredComponents(System.Int32 RowIndex)
```

## Parameters

- `RowIndex` (System.Int32): 1-based row index, if more than one subassembly or weldment are dissolved; 0, if only one subassembly or weldment is dissolved

## Return Value

True if the subassembly or weldment is restored, false if not

## Availability

SOLIDWORKS 2012 SP5, Revision Number 20.5

## Examples

- [Dissolve Subassembly in a BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_VB.htm)
- [Dissolve Subassembly in a BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_VBNET.htm)
- [Dissolve Subassembly in a BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_CSharp.htm)

## See Also

- `IBomTableAnnotation.Dissolve`
