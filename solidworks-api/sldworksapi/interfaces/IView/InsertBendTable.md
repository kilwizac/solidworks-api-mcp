---
type: method
interface: IView
member: InsertBendTable
returns: BendTableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings, ui]
---

# IView.InsertBendTable

Inserts a bend table for this drawing view.

## Signature

```csharp
BendTableAnnotation InsertBendTable(System.Boolean UseAnchorPoint, System.Double X, System.Double Y, System.Int32 AnchorType, System.String StartValue, System.String TableTemplate)
```

## Parameters

- `UseAnchorPoint` (System.Boolean): True to insert the bend table at the sheet format anchor point, false to insert it at the point specified by the X and Y parameters of this method
- `X` (System.Double): X-coordinate for placement of the bend table; valid only when UseAnchorPoint is false
- `Y` (System.Double): Y-coordinate for placement of the bend table; valid only when UseAnchorPoint is false
- `AnchorType` (System.Int32): Anchor type as defined in swBomConfigurationAnchorType_e
- `StartValue` (System.String): Starting datum tag; a value from A to Z for letter tags; a positive integer for number tags
- `TableTemplate` (System.String): Full pathname of the template (e.g., install_dir\lang\language\bendtable-standard.sldbndtbt)

## Return Value

IBendTableAnnotation

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Bend Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_VB.htm)
- [Insert Bend Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_VBNET.htm)
- [Insert Bend Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_CSharp.htm)

## See Also

- `IBendTable`
- `IPartDoc.InsertBendTable`
