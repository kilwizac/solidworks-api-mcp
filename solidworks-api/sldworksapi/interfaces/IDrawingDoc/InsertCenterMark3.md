---
type: method
interface: IDrawingDoc
member: InsertCenterMark3
returns: CenterMark
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertCenterMark3

Inserts a center mark in a drawing document.

## Signature

```csharp
CenterMark InsertCenterMark3(System.Int32 Style, System.Boolean Propagate, System.Boolean Slot)
```

## Parameters

- `Style` (System.Int32): Style as defined in swCenterMarkStyle_e
- `Propagate` (System.Boolean): True if the center mark should propagate throughout the pattern, false if not
- `Slot` (System.Boolean): True if this is slot-style center mark, false if not

## Return Value

Center mark

## Remarks

Call IView::AutoInsertCenterMarks to automatically insert center marks in multiple drawing views.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
