---
type: property
interface: IDocumentSpecification
member: Selective
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, selections]
readonly: false
---

# IDocumentSpecification.Selective

Gets or sets whether to open a document in Quick view (parts and drawings) or Quick view / Selective (assemblies) mode.

## Signature

```csharp
System.Boolean Selective {get; set;}
```

## Return Value

True to open the document in Quick view / Selective open mode, false to not

## Remarks

Use IDocumentSpecification::ComponentList to specify the selected components to load when opening the assembly document.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Whether Components Are Loaded (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_CSharp.htm)
- [Get Whether Components Are Loaded (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VBNET.htm)
- [Get Whether Components Are Loaded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VB.htm)
- [Open Assembly Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_CSharp.htm)
- [Open Assembly Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_VBNET.htm)
- [Open Assembly Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetUnloadedComponentNames`
- `IAssemblyDoc.HasUnloadedComponents`
- `IComponent2.GetHiddenUnloadedChildrenCount`
- `IComponent2.GetUnloadedComponentNames`
- `IComponent2.HasUnloadedComponents`
- `IDocumentSpecification.InteractiveComponentSelection`
