---
type: property
interface: IDocumentSpecification
member: IgnoreHiddenComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IDocumentSpecification.IgnoreHiddenComponents

Gets or sets whether to load hidden components when opening an assembly or drawing document.

## Signature

```csharp
System.Boolean IgnoreHiddenComponents {get; set;}
```

## Return Value

True to load hidden components, false to not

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
