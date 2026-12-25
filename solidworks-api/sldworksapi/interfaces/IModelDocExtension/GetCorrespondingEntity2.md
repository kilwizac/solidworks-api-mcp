---
type: method
interface: IModelDocExtension
member: GetCorrespondingEntity2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, ui]
---

# IModelDocExtension.GetCorrespondingEntity2

Gets the entity in the underlying part or subassembly that corresponds to the specified entity in this assembly or drawing view.

## Signature

```csharp
System.Object GetCorrespondingEntity2(System.Object Entity)
```

## Parameters

- `Entity` (System.Object): Dispatch pointer to a vertex, face, or edge entity in this drawing view or assembly

## Return Value

Corresponding entity in the underlying part or subassembly; null or Nothing if none found (see Remarks)

## Remarks

To get the assembly entity corresponding to a given component entity, use IComponent2::GetCorrespondingEntity.

To get the drawing view entity corresponding to a given part or assembly entity, use IView::GetCorrespondingEntity.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Get Corresponding Entities Between Parts and Drawing Views (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Entities_Between_Parts_and_Views_Example_VB.htm)
- [Get Corresponding Entities Between Parts and Drawing Views (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Entities_Between_Parts_and_Views_Example_VBNET.htm)
- [Get Corresponding Entities Between Parts and Drawing Views (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Entities_Between_Parts_and_Views_Example_CSharp.htm)

## See Also

- `IModelDocExtension.GetCorresponding2`
