---
type: method
interface: IDrawingDoc
member: CreateFlatPatternViewFromModelView3
returns: View
docset: sldworksapi
deprecated: false
since_version: 2007 SP5
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateFlatPatternViewFromModelView3

Creates a flat-pattern view from a model view.

## Signature

```csharp
View CreateFlatPatternViewFromModelView3(System.String ModelName, System.String ConfigName, System.Double LocX, System.Double LocY, System.Double LocZ, System.Boolean HideBendLines, System.Boolean FlipView)
```

## Parameters

- `ModelName` (System.String): Name of model
- `ConfigName` (System.String): Name of configuration
- `LocX` (System.Double): X coordinate
- `LocY` (System.Double): Y coordinate
- `LocZ` (System.Double): Z coordinate
- `HideBendLines` (System.Boolean): True hides bend lines, false does not
- `FlipView` (System.Boolean): True flips the view, false does not

## Return Value

Flat-pattern view

## Availability

SOLIDWORKS 2007 SP5, Revision Number 15.5

## Examples

- [Create and Flip Flat-Pattern View of Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Flip_Flat-Pattern_View_of_Sheet_Metal_Part_Example_VB.htm)

## See Also

- `IView.FlipView`
- `IView.IsFlatPatternView`
