---
type: method
interface: IView
member: GetCorrespondingEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [drawings, ui]
---

# IView.GetCorrespondingEntity

Gets the entity in this drawing view that corresponds to the specified part or assembly entity.

## Signature

```csharp
System.Object GetCorrespondingEntity(System.Object Entity)
```

## Parameters

- `Entity` (System.Object): Dispatch pointer to a vertex, face, or edge entity in the part or assembly

## Return Value

Corresponding entity in this drawing view; null or Nothing if none found

## Remarks

Use IModelDocExtension::GetCorrespondingEntity2 to get the part entity that corresponds to a drawing view entity.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Get Corresponding Entities Between Parts and Drawing Views (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Entities_Between_Parts_and_Views_Example_VB.htm)
- [Get Corresponding Entities Between Parts and Drawing Views (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Entities_Between_Parts_and_Views_Example_VBNET.htm)
- [Get Corresponding Entities Between Parts and Drawing Views (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Entities_Between_Parts_and_Views_Example_CSharp.htm)

## See Also

- `IView.GetCorresponding`
