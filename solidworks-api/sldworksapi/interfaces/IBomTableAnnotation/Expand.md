---
type: method
interface: IBomTableAnnotation
member: Expand
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IBomTableAnnotation.Expand

Expands the specified item.

## Signature

```csharp
void Expand(System.Int32 ExpandType, System.Int32 Index)
```

## Parameters

- `ExpandType` (System.Int32): Type of item to expand as defined in swBOMTableObjectType_e
- `Index` (System.Int32): Row index; valid only if ExpandType is swBOMTableObjectType_e.swBOMTableObjectType_RowIndex

## Remarks

If ExpandType is swBOMTableObjectType_e.swBOMTableObjectType_CutList, then all cut lists in the table expand.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Expand, Collapse, and Dissolve Subassembly in a BOM Table Example (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_VB.htm)
- [Expand, Collapse, and Dissolve Subassembly in a BOM Table Example (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_VBNET.htm)
- [Expand, Collapse, and Dissolve Subassembly in a BOM Table Example (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Dissolve_Subassembly_in_a_BOM_Table_Example_CSharp.htm)

## See Also

- `IBomTableAnnotation.Collapse`
- `IBomTableAnnotation.Dissolve`
