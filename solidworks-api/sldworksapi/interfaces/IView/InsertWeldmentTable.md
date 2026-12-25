---
type: method
interface: IView
member: InsertWeldmentTable
returns: WeldmentCutListAnnotation
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings, ui]
---

# IView.InsertWeldmentTable

Inserts a weldment cut-list table into this drawing view.

## Signature

```csharp
WeldmentCutListAnnotation InsertWeldmentTable(System.Boolean UseAnchorPoint, System.Double X, System.Double Y, System.Int32 AnchorType, System.String Configuration, System.String TableTemplate)
```

## Parameters

- `UseAnchorPoint` (System.Boolean): If true and the appropriate sheet format anchor point exists, then insert table at this point; if false, then use the values specified for the X and Y arguments as the insertion point
- `X` (System.Double): X coordinate for the placement of the weldment cut-list table; valid only if UserAnchorPoint = False
- `Y` (System.Double): Y coordinate for the placement of the weldment cut-list table; valid only if UseAnchorPoint = False
- `AnchorType` (System.Int32): Anchor type as defined by swBomConfigurationAnchorType_e
- `Configuration` (System.String): Name of the "As Welded" configuration for the weldment cut-list table
- `TableTemplate` (System.String): Path and filename of the template that corresponds to this type of table (see Remarks)

## Return Value

Weldment cut-list annotation

## Remarks

The weldment cut-list table template installed with SOLIDWORKS is <SOLIDWORKS_install_dir>\lang\<language>\cut list.sldwldtbt.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Insert Weldment Cut List Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List_Table_Example_VB.htm)
- [Insert Weldment Cut List Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List_Table_Example_VBNET.htm)
- [Insert Weldment Cut List Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List_Table_Example_CSharp.htm)

## See Also

- `IView.GetKeepLinkedToBOM`
- `IView.GetKeepLinkedToBOMName`
- `IView.SetKeepLinkedToBOM`
