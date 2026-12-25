---
type: method
interface: IView
member: GetFirstCenterMark2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [drawings, ui]
---

# IView.GetFirstCenterMark2

Gets the first center mark in the view.

## Signature

```csharp
System.Object GetFirstCenterMark2()
```

## Return Value

First center mark

## Remarks

This method obsoletes IView::GetFirstCenterMark by supporting inactive sheets.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1

## Examples

- [List Center Marks in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/List_Center_Marks_in_Drawing_Example_VB.htm)
- [Select All Center Marks (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_CSharp.htm)
- [Select All Center Marks (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_VBNET.htm)
- [Select All Center Marks (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_VB.htm)

## See Also

- `IView.GetCenterMarkCount2`
- `IView.GetCenterMarkInfo`
- `IView.GetCenterMarks`
- `ICenterMark.GetNext`
