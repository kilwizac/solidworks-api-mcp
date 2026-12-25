---
type: interface
interface: IAssemblyDoc
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [assemblies, core, ui]
---

# IAssemblyDoc

Allows access to functions that perform assembly operations; for example, adding new components, adding mate conditions, hiding, and exploding components.

## Remarks

The SOLIDWORKS API includes functions that are common to all document types; for example, determining the file name associated with a document is a common operation. To expose common document-level functions, the SOLIDWORKS API uses the IModelDoc2 object.

Events are implemented with delegates in the Microsoft .NET Framework. See the Overview topic for a list of delegates for this interface.

## Examples

- [Run Interference Detection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_CSharp.htm)
- [Run Interference Detection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VBNET.htm)
- [Run Interference Detection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VB.htm)
- [Insert and Save Virtual Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Save_Virtual_Assembly_Example_CSharp.htm)
- [Insert and Save Virtual Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Save_Virtual_Assembly_Example_VBNET.htm)
- [Insert and Save Virtual Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Save_Virtual_Assembly_Example_VB.htm)
- [Add Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Components_Example_CSharp.htm)
- [Add Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Components_Example_VBNET.htm)
- [Add Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Components_Example_VB.htm)
- [Add Component and Mate (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CPlusPlus_COM.htm)
- [Add Component and Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_VB.htm)
- [Insert MidSurface in Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_CSharp.htm)
- [Insert MidSurface in Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_VBNET.htm)
- [Insert MidSurface in Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_VB.htm)
- [Create Auto Route (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Auto_Route_Example_VB.htm)
- [Create Auto Route (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Auto_Route_Example_VBNET.htm)
- [Create Auto Route (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Auto_Route_Example_CSharp.htm)
- [Add Component and Mate (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_VBNET.htm)
- [Add Component and Mate Example (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CSharp.htm)

## Accessors

- `ICollisionDetectionManager.GetAssembly`
