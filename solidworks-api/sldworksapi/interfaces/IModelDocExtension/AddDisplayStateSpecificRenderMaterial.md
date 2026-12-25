---
type: method
interface: IModelDocExtension
member: AddDisplayStateSpecificRenderMaterial
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, ui]
---

# IModelDocExtension.AddDisplayStateSpecificRenderMaterial

Adds the specified appearance to the specified display states in the active configuration and returns the IDs assigned to that appearance.

## Signature

```csharp
System.Boolean AddDisplayStateSpecificRenderMaterial(RenderMaterial PRenderMaterial, System.Int32 DisplayStateOption, System.Object DisplayStateNames, out System.Int32 PWMaterialId1, out System.Int32 PWMaterialId2)
```

## Parameters

- `PRenderMaterial` (RenderMaterial): Appearance to add
- `DisplayStateOption` (System.Int32): Display states as defined in swDisplayStateOpts_e
- `DisplayStateNames` (System.Object): Names of display states to which to add the appearance
- `PWMaterialId1` (System.Int32): First ID of appearance
- `PWMaterialId2` (System.Int32): Second ID of appearance

## Return Value

True if appearance is added, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)

## See Also

- `IModelDocExtension.DeleteDisplayStateSpecificRenderMaterial`
- `IModelDocExtension.IAddDisplayStateSpecificRenderMaterial`
- `IModelDocExtension.IDeleteDisplayStateSpecificRenderMaterial`
- `IConfiguration.CreateDisplayState`
- `IRenderMaterial`
