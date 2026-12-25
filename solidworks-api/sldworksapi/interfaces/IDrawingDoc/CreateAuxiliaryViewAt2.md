---
type: method
interface: IDrawingDoc
member: CreateAuxiliaryViewAt2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateAuxiliaryViewAt2

Creates an auxiliary view based on a selected edge in a drawing view.

## Signature

```csharp
System.Object CreateAuxiliaryViewAt2(System.Double X, System.Double Y, System.Double Z, System.Boolean NotAligned, System.String Label, System.Boolean Showarrow, System.Boolean Flip)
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

Newly created auxiliary view

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IDrawingDoc.ICreateAuxiliaryViewAt2`
- `IDrawingDoc.ICreateDetailViewAt3`
- `IDrawingDoc.CreateDetailViewAt3`
