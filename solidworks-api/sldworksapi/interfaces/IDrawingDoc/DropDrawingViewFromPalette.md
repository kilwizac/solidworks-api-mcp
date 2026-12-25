---
type: method
interface: IDrawingDoc
member: DropDrawingViewFromPalette
returns: View
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.DropDrawingViewFromPalette

Obsolete. Superseded by IDrawingDoc::DropDrawingViewFromPalette2.

## Signature

```csharp
View DropDrawingViewFromPalette(System.Int32 Layout, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Layout` (System.Int32): ID of the drawing view to move to the drawing sheet
- `X` (System.Double): x coordinate where to drop the drawing view
- `Y` (System.Double): y coordinate where to drop the drawing view
- `Z` (System.Double): z coordinate where to drop the drawing view; this coordinate is always 0

## Return Value

Pointer to the IView object

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
