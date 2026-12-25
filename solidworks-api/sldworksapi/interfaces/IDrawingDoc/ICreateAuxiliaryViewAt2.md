---
type: method
interface: IDrawingDoc
member: ICreateAuxiliaryViewAt2
returns: View
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.ICreateAuxiliaryViewAt2

Creates an auxiliary view based on a selected edge in a drawing view.

## Signature

```csharp
View ICreateAuxiliaryViewAt2(System.Double X, System.Double Y, System.Double Z, System.Boolean NotAligned, System.String Label, System.Boolean Showarrow, System.Boolean Flip)
```

## Parameters

- `X` (System.Double): X position for the auxiliary view
- `Y` (System.Double): Y position for the auxiliary view
- `Z` (System.Double): Z position for the auxiliary view
- `NotAligned` (System.Boolean): True aligns the view from its owner, false does not
- `Label` (System.String): String that holds label of the auxiliary view
- `Showarrow` (System.Boolean): True shows the arrow, false hides the arrow
- `Flip` (System.Boolean): True flips the side shown in the auxiliary view, false does not

## Return Value

Pointer to the newly created auxiliary view

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IDrawingDoc.CreateAuxiliaryViewAt2`
- `IDrawingDoc.CreateDetailViewAt3`
- `IDrawingDoc.ICreateDetailViewAt3`
