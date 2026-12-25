---
type: method
interface: IView
member: IGetDetailCircles
returns: DetailCircle
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [drawings, ui]
---

# IView.IGetDetailCircles

Gets the detail circles in this view.

## Signature

```csharp
DetailCircle IGetDetailCircles(System.Int32 NumDetailCircles)
```

## Parameters

- `NumDetailCircles` (System.Int32): Number of detail circles in the view

## Return Value

- in-process, unmanaged C++: Pointer to an array of detail circles
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

See In-process Methods for details about this type of method.

Call IView::GetDetailCircleCount2 to get the value for NumDetailCircles.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IView.GetDetail`
- `IView.GetDetailCircleInfo2`
- `IView.GetDetailCircleStrings`
- `IView.IGetDetail`
- `IView.IGetDetailCircleInfo2`
- `IView.IGetDetailCircleStrings`
- `IView.GetDetailCircles`
