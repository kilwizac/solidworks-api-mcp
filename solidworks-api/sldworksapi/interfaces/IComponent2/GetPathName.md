---
type: method
interface: IComponent2
member: GetPathName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.GetPathName

Gets the full path name for this component.

## Signature

```csharp
System.String GetPathName()
```

## Return Value

Full path name for this component, including the filename

## Remarks

The underlying document for this component might not have been loaded into memory if the component is lightweight or suppressed. In this situation, IComponent2::GetModelDoc or IComponent2::IGetModelDoc may return NULL and the file and path name returned by this method will be the As-Saved file and path name for the IComponent2.

This method does not apply search criteria or look in the current working directory for the component file reference if the component is lightweight or suppressed.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Component for Selected Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_for_Selected_Entity_Example_VB.htm)
- [Get Components Properties in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_Properties_in_Drawing_View_Example_VB.htm)
- [Get Part for Corresponding Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part_for_Corresponding_Component_Example_VB.htm)
- [Make Assembly Components Lightweight (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Assembly_Components_Lightweight_Example_VB.htm)
- [Set All Assembly Components Lightweight or Resolved (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_All_Assembly_Components_Lightweight_or_Resolved_Example_VB.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_CSharp.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VBNET.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VB.htm)

## See Also

- `IModelDoc2.GetPathName`
- `IComponent2.GetImportedPath`
