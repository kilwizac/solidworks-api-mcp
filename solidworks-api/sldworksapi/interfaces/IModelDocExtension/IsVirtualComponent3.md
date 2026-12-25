---
type: method
interface: IModelDocExtension
member: IsVirtualComponent3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP4
categories: [core, ui]
---

# IModelDocExtension.IsVirtualComponent3

Gets the paths to parent assembly components, up to and including the first non-virtual parent, if the model is a virtual component.

## Signature

```csharp
System.Boolean IsVirtualComponent3(out System.Object PathChain, out System.Object TitleChain)
```

## Parameters

- `PathChain` (System.Object): Array of fully qualified paths to parent assembly components, up to and including the first non-virtual parent assembly component, if the model is a virtual component
- `TitleChain` (System.Object): Array of document titles; each document title corresponds to a fully qualified path in PathChain

## Return Value

True if the component is virtual, false if not

## Availability

SOLIDWORKS 2008 SP4, Revision Number 16.4

## Examples

- [Get Paths and Titles of Parent of Virtual Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_and_Titles_of_Parents_of_Virtual_Component_Example_CSharp.htm)
- [Get Paths and Titles of Parent of Virutal Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_and_Titles_of_Parents_of_Virtual_Component_Example_VBNET.htm)
- [Get Paths and Titles of Parent of Virtual Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_and_Titles_of_Parents_of_Virtual_Component_Example_VB.htm)

## See Also

- `IComponent2.IsVirtual`
- `IAssemblyDoc.InsertNewVirtualAssembly`
- `IComponent2.MakeVirtual`
