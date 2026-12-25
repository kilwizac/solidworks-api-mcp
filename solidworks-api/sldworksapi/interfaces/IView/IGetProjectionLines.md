---
type: method
interface: IView
member: IGetProjectionLines
returns: ProjectionArrow
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [drawings, ui]
---

# IView.IGetProjectionLines

Gets the projection lines (arrows) in this drawing view.

## Signature

```csharp
ProjectionArrow IGetProjectionLines(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of projection lines

## Return Value

- in-process, unmanaged C++: Pointer to an array of projection lines
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

This method only works for base drawing views; it does not work for projected or auxiliary views.

Multiple projection lines can exist in a view. This method returns the interface for each projection line so that an application such as DXF/DWG translation can create the projection lines with the base drawing view rather than creating those lines when cycling through the views and finding a projected or auxiliary view.

Before calling this method, call IView::GetProjectionLineCount to get the value for Count.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2

## See Also

- `IView.GetProjectionLines`
- `IView.GetProjectionArrow`
- `IView.GetBaseView`
- `IView.IGetBaseView`
- `IView.IGetProjectionArrow`
