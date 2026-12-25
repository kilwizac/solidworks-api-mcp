---
type: method
interface: IModelDocExtension
member: GetRenderMaterialsCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.GetRenderMaterialsCount2

Gets the number of appearances applied to this model document in the specified display states.

## Signature

```csharp
System.Int32 GetRenderMaterialsCount2(System.Int32 DisplayStateOption, System.Object DisplayStateNames)
```

## Parameters

- `DisplayStateOption` (System.Int32): Display states as defined in swDisplayStateOpts_e
- `DisplayStateNames` (System.Object): Array of display state names

## Return Value

Number of appearances

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)

## See Also

- `IModelDocExtension.UpdateRenderMaterialsInSceneGraph`
- `IModelDocExtension.GetRenderMaterials2`
- `IModelDocExtension.CreateRenderMaterial`
