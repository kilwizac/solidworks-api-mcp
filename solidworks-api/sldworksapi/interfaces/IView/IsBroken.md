---
type: method
interface: IView
member: IsBroken
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.IsBroken

Gets whether the drawing view is displayed with a break.

## Signature

```csharp
System.Boolean IsBroken()
```

## Return Value

True if the view is displayed with a break, false if not

## Remarks

This method indicates if the view is displayed broken, not if the view has break lines.

A drawing view can have break lines without the break being applied. To determine if a view has break lines, use IView::GetBreakLineCount or IView::GetBreakLines or IView::IGetBreakLines.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IView.IGetBreakLineInfo`
- `IView.GetBreakLineCount`
- `IView.GetBreakLineInfo`
- `IView.BreakLineGap`
- `IView.InsertBreak`
