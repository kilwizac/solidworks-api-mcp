---
type: method
interface: ISheet
member: GetViews
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [drawings, ui]
---

# ISheet.GetViews

Gets the drawing views on this sheet.

## Signature

```csharp
System.Object GetViews()
```

## Return Value

Array of drawing views on this sheet

## Remarks

If this sheet is:
- Active, this method returns the drawing views, standard orientation views selected when the view was created, and any named views.
- Not active, this method returns only the drawing views.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get and Set Table Anchor of Hole Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_CSharp.htm)
- [Get and Set Table Anchor of Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_VBNET.htm)
- [Get and Set Table Anchor of Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_VB.htm)
