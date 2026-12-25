---
type: method
interface: IBreakLine
member: GetView
returns: View
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IBreakLine.GetView

Gets the drawing view for this break line.

## Signature

```csharp
View GetView()
```

## Return Value

Pointer to the IView object

## Remarks

A drawing view can have several breaks. To get all of the breaks in a drawing view, use IView::GetBreakLines.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
