---
type: property
interface: IDocumentSpecification
member: ComponentList
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IDocumentSpecification.ComponentList

Gets or sets the selected components to load when opening an assembly document.

## Signature

```csharp
System.Object ComponentList {get; set;}
```

## Return Value

Selected components to open when opening an assembly document (see Remarks)

## Remarks

Use IDocumentSpecification::Selective to specify to load only selected components when opening an assembly document.

## Availability

SolildWorks 2008 FCS, Revision Number 16.0

## Examples

- [Get Whether Components Are Loaded (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_CSharp.htm)
- [Get Whether Components Are Loaded (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VBNET.htm)
- [Get Whether Components Are Loaded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VB.htm)
- [Open Assembly Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_CSharp.htm)
- [Open Assembly Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_VBNET.htm)
- [Open Assembly Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_VB.htm)

## See Also

- `IDocumentSpecification.InteractiveComponentSelection`
