---
type: method
interface: IView
member: AutoInsertCenterMarks
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2012 SP0
categories: [drawings, ui]
---

# IView.AutoInsertCenterMarks

Obsolete. Superseded by IView::AutoInsertCenterMarks2.

## Signature

```csharp
System.Boolean AutoInsertCenterMarks(System.Int32 InsertType, System.Int32 InsertOption, System.Boolean LinearSlotCenter, System.Boolean ArcSlotCenter, System.Boolean UseDocumentDefaults, System.Double Size, System.Boolean ExtendedLines, System.Boolean CenterLineFont, System.Double Angle)
```

## Parameters

- `InsertType` (System.Int32): Features for which to insert center marks as defined in swAutoInsertCenterMarkTypes_e
- `InsertOption` (System.Int32): Center mark options as defined in swCenterMarkConnectionLine_e
- `LinearSlotCenter` (System.Boolean): True to add center marks to slot centers, false to add them to slot ends
- `ArcSlotCenter` (System.Boolean): True to add center marks to arc centers, false to add them to arc ends
- `UseDocumentDefaults` (System.Boolean): True to use the display attribute defaults specified in Document Properties > Centerlines/Center Marks, false to use the display attributes set by this method
- `Size` (System.Double): Size of center mark; valid only if UseDocumentDefaults is false
- `ExtendedLines` (System.Boolean): True to extend lines from center mark points, false to not; valid only if UseDocumentDefaults is false
- `CenterLineFont` (System.Boolean): True to use the centerline font, false to not; valid only if UseDocumentDefaults is false
- `Angle` (System.Double): Rotation angle for the center mark; a positive angle rotates the center mark counterclockwise

## Return Value

True if successful, false if not

## Remarks

Call this method on each active view in which you want to insert center marks.

Before calling this method:
1. Call IDrawingDoc::ActivateView with the name of the view to activate.
2. Call IDrawingDoc::ActiveDrawingView to get a handle on the activated view.

Call IDrawingDoc::InsertCenterMark3 if you want to insert one center mark in one view.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IView.GetCenterMarkCount2`
- `IView.GetCenterMarkInfo`
- `IView.GetCenterMarks`
