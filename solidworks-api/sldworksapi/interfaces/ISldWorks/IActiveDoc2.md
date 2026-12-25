---
type: property
interface: ISldWorks
member: IActiveDoc2
returns: ModelDoc2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
readonly: true
---

# ISldWorks.IActiveDoc2

Gets the currently active document.

## Signature

```csharp
ModelDoc2 IActiveDoc2 {get;}
```

## Return Value

Model document or null if the operation fails

## Remarks

If no document is active, then null is returned. This is a read-only property.

The currently active document cannot be the document that is being edited by the end-user. For example, you can use in-context editing to modify an assembly component. The currently active document is the assembly, but the edit target is the assembly component. For assemblies, you can determine the edit target by using the IAssemblyDoc::GetEditTarget or IAssemblyDoc::IGetEditTarget2 method.

## Examples

- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Get Names of Configurations Using Variant (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/ConfigurationTraversalCPP.htm)
- [Get Object's Persistent Reference ID (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Object_s_Persistent_Reference_ID_Example_CPlusPlus_COM.htm)

## See Also

- `ISldWorks.ActiveDoc`
- `ISldWorks.ActivateDoc2`
- `ISldWorks.EnumDocuments2`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.GetOpenedFileInfo`
- `ISldWorks.GetOpenFileName`
- `ISldWorks.IActivateDoc3`
- `ISldWorks.IGetOpenDocumentByName2`
- `ISldWorks.OpenDoc6`
- `ISldWorks.IGetFirstDocument2`
