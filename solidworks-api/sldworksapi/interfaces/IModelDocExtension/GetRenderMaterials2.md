---
type: method
interface: IModelDocExtension
member: GetRenderMaterials2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.GetRenderMaterials2

Gets the appearances applied to this model document in the specified display states.

## Signature

```csharp
System.Object GetRenderMaterials2(System.Int32 DisplayStateOption, System.Object DisplayStateNames)
```

## Parameters

- `DisplayStateOption` (System.Int32): Display states as defined in swDisplayStateOpts_e
- `DisplayStateNames` (System.Object): Array of display state names

## Return Value

Array of appearances

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)

## See Also

- `IModelDocExtension.CreateRenderMaterial`
- `IModelDocExtension.GetRenderMaterialsCount2`
- `IModelDocExtension.UpdateRenderMaterialsInSceneGraph`
