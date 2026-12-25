---
type: property
interface: IComponent2
member: Name2
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: false
---

# IComponent2.Name2

Gets or sets the name of the selected component.

## Signature

```csharp
System.String Name2 {get; set;}
```

## Return Value

Name of this component

## Remarks

This property returns a name that includes an instance number. For example:

Part1-1

indicates that this is the first instance of the Part1 Component2. If you are examining a component that is within a subassembly, then this property returns a name that includes the full hierarchical path of component names. For example:

subAssem1-2/Part1-1

indicates that this component (Part1) is the first instance within the subAssem1 Component2. It also shows that the second instance of subAssem1 is referenced.

If you are setting the name of a component:
- Before executing a name change, this property checks the swExtRefUpdateCompNames setting. If swExtRefUpdateCompNames is true, then the name change fails; if swExtRefUpdateCompNames is false, then the name change succeeds. Use ISldWorks::GetUserPreferenceToggle to change the swExtRefUpdateCompNames setting. Also, remember that some special characters are reserved by SOLIDWORKS, so be sure to use valid characters in the new name.
- The component must be selected.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Component and Mate (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CPlusPlus_COM.htm)
- [Change Material Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Material_Properties_Example_VB.htm)
- [Check Interference Using AssemblyDoc::ToolsCheckInterference2 (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Interference_using_AssemblyDoc_ToolsCheckInterference2_Example_VB.htm)
- [Get Component Names and Types for Inplace Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Names_and_Types_for_Inplace_Mate_Example_VB.htm)
- [Get Component via Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Via_Display_Dimension_Example_VB.htm)
- [Traverse Assembly at Component Level (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_Level_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VBNET.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_CSharp.htm)
- [Change Name of Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Name_of_Component_Example_CSharp.htm)
- [Change Name of Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Name_of_Component_Example_VBNET.htm)
- [Change Name of Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Name_of_Component_Example_VB.htm)

## See Also

- `IComponent2.GetSelectByIDString`
- `IAssemblyDoc.GetComponentByName`
- `IAssemblyDoc.GetUnloadedComponentNames`
