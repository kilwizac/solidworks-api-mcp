---
type: method
interface: IView
member: InsertCutListPropertyNote
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings, ui]
---

# IView.InsertCutListPropertyNote

Inserts a note that contains all of the cut list item properties of a sheet metal part.

## Signature

```csharp
void InsertCutListPropertyNote(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): x coordinate of the note
- `Y` (System.Double): y coordinate of the note
- `Z` (System.Double): z coordinate of the note

## Remarks

This method requires a flat pattern drawing view.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Insert Cut List Item Property Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cut_List_Item_Property_Note_Example_VB.htm)
- [Insert Cut List Item Property Note (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cut_List_Item_Property_Note_Example_VBNET.htm)
- [Insert Cut List Item Property Note (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cut_List_Item_Property_Note_Example_CSharp.htm)
