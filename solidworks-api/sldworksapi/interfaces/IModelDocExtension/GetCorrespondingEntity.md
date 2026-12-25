---
type: method
interface: IModelDocExtension
member: GetCorrespondingEntity
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2007 SP1
categories: [core, ui]
---

# IModelDocExtension.GetCorrespondingEntity

Obsolete. Superseded by IModelDocExtension::GetCorrespondingEntity2.

## Signature

```csharp
System.Object GetCorrespondingEntity(System.Object Entity)
```

## Parameters

- `Entity` (System.Object): Dispatch pointer to a vertex, face, or edge entity

## Return Value

Dispatch pointer to the corresponding entity in the context of the component

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15.1

## Examples

- [Get Part for Corresponding Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part_for_Corresponding_Component_Example_VB.htm)
- [Open Part from Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Part_from_Assembly_Example_VB.htm)

## See Also

- `IComponent2.GetCorresponding`
- `IComponent2.GetCorrespondingEntity`
- `IComponent2.IGetCorrespondingEntity`
