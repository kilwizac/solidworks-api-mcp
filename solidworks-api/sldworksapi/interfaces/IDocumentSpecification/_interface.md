---
type: interface
interface: IDocumentSpecification
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IDocumentSpecification

Allows you to specify how to open a model document. Use this interface's properties before calling ISldWorks::OpenDoc7 to specify how you want to open a model document.

## Remarks

The following properties are not valid when opening a 3DEXPERIENCE file using SOLIDWORKS Design connected to the 3DEXPERIENCE platform:
- IDocumentSpecification::FileName
- IDocumentSpecification::ConfigurationName
- IDocumentSpecification::DocumentType
- IDocumentSpecification::DisplayState
- IDocumentSpecification::InteractiveAdvancedOpen
- IDocumentSpecification::InteractiveComponentSelection
- IDocumentSpecification::LoadExternalReferencesInMemory

## Examples

- [IPLMObjectSpecification](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPLMObjectSpecification.html)
- [Hide All Edges in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_All_Edges_in_Drawing_View_Example_VB.htm)
- [Open Drawing Document Read-only (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Drawing_Document_Read-only_Example_VB.htm)
- [Get Whether Components Are Loaded (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_CSharp.htm)
- [Get Whether Components Are Loaded (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VBNET.htm)
- [Get Whether Components Are Loaded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VB.htm)
- [Open Assembly Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_CSharp.htm)
- [Open Assembly Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_VBNET.htm)
- [Open Assembly Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_VB.htm)

## See Also

- `ISldWorks.OpenDoc6`

## Accessors

- `ISldWorks.GetOpenDocSpec`
