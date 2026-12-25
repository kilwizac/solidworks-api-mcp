---
type: method
interface: IComponent2
member: GetSelectByIDString
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies, selections]
---

# IComponent2.GetSelectByIDString

Gets the name of the component for possible use with IModelDocExtension::SelectByID2, for selectively opening a document using ISldWorks::OpenDoc7 and IDocumentSpecification, etc.

## Signature

```csharp
System.String GetSelectByIDString()
```

## Return Value

Name of component

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Component Name from Selected Entity (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Name_From_Selected_Entity_Example_VBNET.htm)
- [Get Component Name From Selected Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Name_From_Selected_Entity_Example_VB.htm)
- [Get Component Name from Selected Entity (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Name_From_Selected_Entity_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.GetComponentByName`
- `IComponent2.Name2`
- `IAssemblyDoc.GetUnloadedComponentNames`
