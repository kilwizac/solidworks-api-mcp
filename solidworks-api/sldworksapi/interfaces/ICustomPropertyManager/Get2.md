---
type: method
interface: ICustomPropertyManager
member: Get2
returns: void
docset: sldworksapi
deprecated: true
since_version: 2004 SP4
categories: [documents]
---

# ICustomPropertyManager.Get2

Obsolete. Superseded by ICustomPropertyManager::Get3.

## Signature

```csharp
void Get2(System.String FieldName, out System.String ValOut, out System.String ReesolvedValOut)
```

## Parameters

- `FieldName` (System.String): Name of the custom property
- `ValOut` (System.String): Value of the custom property
- `ReesolvedValOut` (System.String): Evaluated value of the custom property

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Get Custom Properties for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VB.htm)
- [Get Custom Properties for Cut-list Item (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Cut-list_Item_Example_VB.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_CSharp.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VBNET.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VB.htm)

## See Also

- `ICustomPropertyManager.GetAll`
- `ICustomPropertyManager.IGetAll`
- `ICustomPropertyManager.Set`
