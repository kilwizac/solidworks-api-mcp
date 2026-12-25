---
type: method
interface: IView
member: GetCenterMarks
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.GetCenterMarks

Gets all of the center marks that are features in the view.

## Signature

```csharp
System.Object GetCenterMarks()
```

## Return Value

Centermarks that are features in this view

## Remarks

Center marks are now annotations. Previously, center marks were features. This method returns an empty array for center marks that are annotations; thus, this method is only valid for center marks that are features. See ICenterMark for details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [List Center Marks in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/List_Center_Marks_in_Drawing_Example_VB.htm)

## See Also

- `IView.GetCenterMarkCount2`
- `IView.GetCenterMarkInfo`
- `IView.GetFirstCenterMark`
- `IView.IGetCenterMarkInfo`
- `IView.IGetCenterMarks`
- `ICenterMark`
- `IView.AutoInsertCenterMarks`
