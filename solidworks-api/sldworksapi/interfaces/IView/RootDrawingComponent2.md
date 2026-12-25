---
type: property
interface: IView
member: RootDrawingComponent2
returns: DrawingComponent
docset: sldworksapi
deprecated: false
since_version: 2026 SP2
categories: [drawings, ui]
readonly: true
---

# IView.RootDrawingComponent2

Gets the root component of this drawing view.

## Signature

```csharp
DrawingComponent RootDrawingComponent2(System.Boolean InChildContext) {get;}
```

## Parameters

- `InChildContext` (System.Boolean): True to return the temporary root component of this section view, false to return the root drawing component of this view's parent view (see Remarks)

## Return Value

Drawing component

## Remarks

For all drawing views except section views, this property returns the root drawing component of the drawing view's parent view. For section views only, this property returns the root drawing component of the temporary assembly that is created specifically for the section view. To access the real root drawing component of the section view, first call IView::GetBaseView to get the section view's base view. Then use this property to get the root drawing drawing component.

## Availability

SOLIDWORKS 2026 SP02, Revision Number 34.2
