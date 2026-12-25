---
type: method
interface: IBomTableAnnotation
member: Collapse
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IBomTableAnnotation.Collapse

Collapses the specified item.

## Signature

```csharp
void Collapse(System.Int32 CollapseType, System.Int32 Index)
```

## Parameters

- `CollapseType` (System.Int32): Type of item to collapse as defined in swBOMTableObjectType_e (see Remarks)
- `Index` (System.Int32): Row index; valid only if CollapseType is swBOMTableObjectType_e.swBOMTableObjectType_RowIndex

## Remarks

If CollapseType is swBOMTableObjectType_e.swBOMTableObjectType_CutList, then all cut lists in the table collapse.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Expand, Collapse, and Dissolve a Subassembly in a BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_VB.htm)
- [Expand, Collapse, and Dissolve a Subassembly in a BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_VBNET.htm)
- [Expand, Collapse, and Dissolve a Subassembly in a BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_CSharp.htm)

## See Also

- `IBomTableAnnotation.Expand`
- `IBomTableAnnotation.Dissolve`
