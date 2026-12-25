---
type: method
interface: IView
member: GetBreakLines
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.GetBreakLines

Gets the all of the breaks in this view.

## Signature

```csharp
System.Object GetBreakLines()
```

## Return Value

Breaks in this view

## Remarks

This method gets all of the breaks in the view, regardless if the view is broken. A drawing view can have break lines that are not applied. To determine whether a view is broken, use IView::IsBroken.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IView.IGetBreakLines`
- `IView.IGetBreakLineInfo`
- `IView.GetBreakLineCount`
- `IView.GetBreakLineInfo`
- `IView.BreakLineGap`
- `IView.InsertBreak`
