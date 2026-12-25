---
type: method
interface: IComponent2
member: SaveVirtualComponent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [assemblies, file-io]
---

# IComponent2.SaveVirtualComponent

Saves a virtual component to an external file.

## Signature

```csharp
System.Boolean SaveVirtualComponent(System.String CompPathName)
```

## Parameters

- `CompPathName` (System.String): String containing full pathname of file to save component to

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Insert New Virtual Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_CSharp.htm)
- [Insert New Virtual Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_VBNET.htm)
- [Insert New Virtual Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_VB.htm)

## See Also

- `IComponent2.IsVirtual`
- `IModelDocExtension.IsVirtualComponent3`
- `IAssemblyDoc.InsertNewVirtualPart`
- `IAssemblyDoc.InsertNewAssembly`
- `IAssemblyDoc.InsertNewVirtualAssembly`
- `IComponent2.MakeVirtual`
