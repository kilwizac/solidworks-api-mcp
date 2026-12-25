---
type: method
interface: IAssemblyDoc
member: GetComponentByName
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetComponentByName

Gets the specified top-level assembly component.

## Signature

```csharp
Component2 GetComponentByName(System.String CompName)
```

## Parameters

- `CompName` (System.String): Name of the top-level assembly component to get

## Return Value

Component

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Component by Name (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_by_Name_Example_CSharp.htm)
- [Get Component by Name (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_by_Name_Example_VBNET.htm)
- [Get Component by Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_by_Name_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetComponents`
- `IAssemblyDoc.IGetComponents`
- `IAssemblyDoc.GetUnloadedComponentNames`
- `IComponent2.GetSelectByIDString`
- `IComponent2.Name2`
- `IAssemblyDoc.GetComponentByID`
