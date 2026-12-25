---
type: property
interface: IDrawingComponent
member: Visible
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
readonly: false
---

# IDrawingComponent.Visible

Gets or sets the visibility state for this component for this drawing view.

## Signature

```csharp
System.Boolean Visible {get; set;}
```

## Return Value

True if the component is visible, false if hidden

## Remarks

Call the IModelDoc2::Rebuild after setting this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Components' Properties in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_Properties_in_Drawing_View_Example_VB.htm)
- [Hide Drawing Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_Drawing_Components_Example_VB.htm)
