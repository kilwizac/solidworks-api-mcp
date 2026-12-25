---
type: method
interface: IView
member: GetCenterMarkCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.GetCenterMarkCount2

Gets the number of center marks that are features in the view.

## Signature

```csharp
System.Int32 GetCenterMarkCount2(ref System.Int32 Size)
```

The help page gives `Size` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Size` (System.Int32): Not used

## Return Value

Number of center marks in the view

## Remarks

Center marks are now annotations. Previously, center marks were features. This method is only valid for center marks that are features.

One difference between this method and the now obsolete IView::GetCenterMarkCount is that this method also works if this view represents the drawing sheet. The original method always returns 0 if this view is the drawing sheet.

Call this method before calling IView::IGetCenterMarks to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IView.GetCenterMarkInfo`
- `IView.GetCenterMarks`
- `IView.IGetCenterMarkInfo`
- `IView.IGetCenterMarks`
- `IView.GetFirstCenterMark`
- `ICenterMark`
- `IView.AutoInsertCenterMarks`
