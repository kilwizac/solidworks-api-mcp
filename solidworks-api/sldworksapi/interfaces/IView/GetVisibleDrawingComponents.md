---
type: method
interface: IView
member: GetVisibleDrawingComponents
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [drawings, ui]
---

# IView.GetVisibleDrawingComponents

Gets all of the unobscured drawing components in this drawing view of an assembly drawing.

## Signature

```csharp
System.Object GetVisibleDrawingComponents()
```

## Return Value

Visible IDrawingComponents in this drawing view

## Remarks

Visible components are components not completely obscured by other components in the view.

After calling this method to retrieve the visible drawing components, use IDrawingComponent::Component to get a component object that fully supports all of the IComponent2 methods and properties.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

- [Get Visible Drawing Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visible_Drawing_Components_Example_VBNET.htm)
- [Get Visible Drawing Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Visible_Drawing_Components_Example_CSharp.htm)
- [Example on the help page of IView.GetVisibleDrawingComponents](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IView~GetVisibleDrawingComponents.html)

## See Also

- `IView.GetVisibleComponents`
- `IView.GetVisibleEntities2`
