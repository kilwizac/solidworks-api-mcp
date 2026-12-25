---
type: method
interface: IView
member: GetFirstNote2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [drawings, ui]
---

# IView.GetFirstNote2

Gets the first note in the view.

## Signature

```csharp
System.Object GetFirstNote2()
```

## Return Value

First note

## Remarks

This method obsoletes IView::GetFirstNote by supporting inactive sheets.

The sheet must be visible. See ISheet::SheetFormatVisible.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1

## Examples

- [Change Note Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Note_Text_Example_VB.htm)
- [Get All Notes in Drawing Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Notes_in_Drawing_Template_Example_VB.htm)
- [Select Silhouette Edge Attached to Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Silhouette_Edge_Attached_to_Note_Example_VB.htm)
- [Select Silhouette Edge Attached to Note (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Silhouette_Edge_Attached_to_Note_Example_VBNET.htm)
- [Select Silhouette Edge Attached to Note (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Silhouette_Edge_Attached_to_Note_Example_CSharp.htm)

## See Also

- `INote.GetNext`
