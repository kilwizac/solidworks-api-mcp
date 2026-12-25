---
type: property
interface: IView
member: FlipView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP5
categories: [drawings, ui]
readonly: false
---

# IView.FlipView

Gets or sets whether to flip a flat-pattern view of a sheet metal part.

## Signature

```csharp
System.Boolean FlipView {get; set;}
```

## Return Value

True to flip the flat-pattern view, false to not

## Availability

SOLIDWORKS 2007 SP5, Revision Number 15.5

## Examples

- [Create and Flip Flat-Pattern View of Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Flip_Flat-Pattern_View_of_Sheet_Metal_Part_Example_VB.htm)

## See Also

- `IDrawingDoc.CreateFlatPatternViewFromModelView3`
