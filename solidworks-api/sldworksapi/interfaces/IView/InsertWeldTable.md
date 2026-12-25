---
type: method
interface: IView
member: InsertWeldTable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [drawings, ui]
---

# IView.InsertWeldTable

Inserts a weld table into this drawing view.

## Signature

```csharp
System.Boolean InsertWeldTable(System.Boolean UseAnchorPoint, System.Boolean IncludeAnnotations, System.Boolean CombineSameType, System.Double X, System.Double Y, System.Int32 AnchorType, System.String Configuration, System.String TableTemplate)
```

## Parameters

- `UseAnchorPoint` (System.Boolean): If true and the appropriate sheet format anchor point exists, then insert the table at the anchor point; if false, then use the values specified for the X and Y arguments as the insertion point
- `IncludeAnnotations` (System.Boolean): True to include weld symbols not attached to cosmetic weld features, false to not
- `CombineSameType` (System.Boolean): True to group welds having the same weld symbol and weld size, false to not
- `X` (System.Double): X coordinate in meters for the placement of the weld table; valid only if UseAnchorPoint = False
- `Y` (System.Double): Y coordinate in meters for the placement of the weld table; valid only if UseAnchorPoint = False
- `AnchorType` (System.Int32): Anchor type as defined by swBomConfigurationAnchorType_e
- `Configuration` (System.String): Name of the part configuration for which to insert the weld table
- `TableTemplate` (System.String): Path and filename of the template that corresponds to this type of table (see Remarks)

## Return Value

True if successful, false if not

## Remarks

The weld table template installed with SOLIDWORKS is <SOLIDWORKS_install_dir>\lang\<language>\weldtable-standard.sldwldtbt.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Insert Weld Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Table_Example_VB.htm)
- [Insert Weld Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Table_Example_VBNET.htm)
- [Insert Weld Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Table_Example_CSharp.htm)
