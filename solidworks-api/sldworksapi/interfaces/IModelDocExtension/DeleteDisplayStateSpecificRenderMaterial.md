---
type: method
interface: IModelDocExtension
member: DeleteDisplayStateSpecificRenderMaterial
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, ui]
---

# IModelDocExtension.DeleteDisplayStateSpecificRenderMaterial

Deletes the specified appearances, using the IDs of the appearances, from the active configuration.

## Signature

```csharp
System.Boolean DeleteDisplayStateSpecificRenderMaterial(System.Object PWMaterialId1, System.Object PWMaterialId2)
```

## Parameters

- `PWMaterialId1` (System.Object): Array of the first IDs of the appearances to delete
- `PWMaterialId2` (System.Object): Array of the second IDs of the appearance to delete

## Return Value

True if the appearances are deleted, false if not

## Remarks

Call IRenderMaterial::GetMaterialIds to the get IDs of the appearances added to the model, then call IModelDocExtension::DeleteDisplayStateSpecificRenderMaterial to delete the appearances.

Call IModelDoc2::EditRebuild3 once after completing any call or series of calls to DeleteDisplayStateSpecificRenderMaterial.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)

## See Also

- `IModelDocExtension.AddDisplayStateSpecificRenderMaterial`
- `IModelDocExtension.IAddDisplayStateSpecificRenderMaterial`
- `IModelDocExtension.IDeleteDisplayStateSpecificRenderMaterial`
- `IRenderMaterial`
