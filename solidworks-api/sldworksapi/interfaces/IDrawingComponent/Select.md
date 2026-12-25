---
type: method
interface: IDrawingComponent
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings, selections]
---

# IDrawingComponent.Select

Selects the specified drawing component.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True to append this selection to the selection list, false to replace the selection list with this selection
- `Data` (SelectData): Pointer to the ISelectData object

## Return Value

True if the drawing component is selected, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Components in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_CSharp.htm)
- [Get Components in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VBNET.htm)
- [Get Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VB.htm)
