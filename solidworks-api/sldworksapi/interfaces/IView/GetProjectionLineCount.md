---
type: method
interface: IView
member: GetProjectionLineCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [drawings, ui]
---

# IView.GetProjectionLineCount

Gets the number of projection lines (arrows) in this drawing view.

## Signature

```csharp
System.Int32 GetProjectionLineCount()
```

## Return Value

Number of projection lines in this drawing view

## Remarks

This method only works for base drawing views; it does not work for projected or auxiliary views.

Call this method before IView::IGetProjectionLines to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2

## See Also

- `IView.GetProjectionLines`
- `IView.GetProjectionArrow`
- `IView.IGetProjectionArrow`
- `IProjectionArrow`
