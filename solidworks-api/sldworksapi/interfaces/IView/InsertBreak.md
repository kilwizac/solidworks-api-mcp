---
type: method
interface: IView
member: InsertBreak
returns: BreakLine
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.InsertBreak

Obsolete. Superseded by IView::InsertBreak2.

## Signature

```csharp
BreakLine InsertBreak(System.Int32 Orientation, System.Double Position1, System.Double Position2, System.Int32 Style)
```

## Parameters

- `Orientation` (System.Int32): Horizontal or vertical cut as defined in swBreakLineOrientation_e
- `Position1` (System.Double): Location of the first line in the break (see Remarks)
- `Position2` (System.Double): Location of the second line in the break (see Remarks)
- `Style` (System.Int32): Cut style as defined in swBreakLineStyle_e

## Return Value

Break line

## Remarks

A break in a drawing view consists of a pair of lines. This method inserts the break lines at the locations indicated by Position1 and Position2.

| If the orientation of the break is... | Then Position1 and Position2 are... |
|---|---|
| Horizontal | Y values, relative to the drawing view origin, indicating where along the Y axis to place the breaks |
| Vertical | X values, relative to the drawing view origin, indicating where along the X axis to place the breaks |

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IView.GetBreakLineCount`
- `IView.GetBreakLineInfo`
- `IView.GetBreakLines`
- `IView.IGetBreakLineInfo`
- `IView.IGetBreakLines`
- `IView.BreakLineGap`
- `IView.IsBroken`
- `IDrawingDoc.BreakView`
- `IBreakLine.Style`
