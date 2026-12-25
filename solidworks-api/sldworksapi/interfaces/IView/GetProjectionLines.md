---
type: method
interface: IView
member: GetProjectionLines
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [drawings, ui]
---

# IView.GetProjectionLines

Gets the projection lines (arrows) in this drawing view.

## Signature

```csharp
System.Object GetProjectionLines()
```

## Return Value

Array of projection lines

## Remarks

This method only works for base drawing views; it does not work for projected or auxiliary views.

Multiple projection lines can exist in a view. This method returns the interface for each projection line so that an application such as DXF/DWG translation can create the projection lines with the base drawing view rather than creating those lines when cycling through the views and finding a projected or auxiliary view.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2

## See Also

- `IView.GetProjectionLineCount`
- `IView.IGetProjectionLines`
- `IView.IGetProjectionArrow`
- `IView.GetProjectionArrow`
- `IView.GetBaseView`
- `IView.IGetBaseView`
