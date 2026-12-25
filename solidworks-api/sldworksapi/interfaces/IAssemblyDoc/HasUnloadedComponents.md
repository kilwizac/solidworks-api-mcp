---
type: method
interface: IAssemblyDoc
member: HasUnloadedComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.HasUnloadedComponents

Gets whether this assembly has hidden or suppressed unloaded components.

## Signature

```csharp
System.Boolean HasUnloadedComponents()
```

## Return Value

True if the assembly has hidden or suppressed unloaded components, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Hidden Components Filenames (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Hidden_Components_Filenames_Example_CSharp.htm)
- [Get Hidden Components Filenames (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Hidden_Components_Filenames_Example_VBNET.htm)
- [Get Hidden Component Filenames (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Hidden_Components_Filenames_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetUnloadedComponentNames`
- `IComponent2.GetHiddenUnloadedChildrenCount`
- `IComponent2.GetUnloadedComponentNames`
- `IComponent2.HasUnloadedComponents`
