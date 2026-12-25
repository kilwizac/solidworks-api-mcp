---
type: method
interface: IView
member: IGetCenterMarks
returns: CenterMark
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.IGetCenterMarks

Gets all of the center marks that are features in the view.

## Signature

```csharp
CenterMark IGetCenterMarks(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of center marks that are features in the view

## Return Value

- in-process, unmanaged C++: Pointer to an array of centermarks that are features in this view
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IView::GetCenterMarkCount2 to get the value for Count.

Center marks are now annotations. Previously, center marks were features. This method returns an empty array for center marks that are annotations; thus, this method is only valid for center marks that are features. See ICenterMark for details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IView.GetCenterMarkInfo`
- `IView.GetCenterMarks`
- `IView.IGetCenterMarkInfo`
- `ICenterMark`
- `IView.AutoInsertCenterMarks`
