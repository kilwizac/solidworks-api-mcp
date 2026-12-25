---
type: interface
interface: ISldWorks
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks

Provides direct and indirect access to all other interfaces exposed in the SOLIDWORKS API.

## Remarks

This interface is the highest-level object in the SOLIDWORKS API. This interface provides a general set of functions that allow application-level operations such as create, open, close, and quit documents, arrange icons and windows, change the active document, and create attribute definitions.

Use CreateObject, GetObject, New, or similar functions to obtain the ISldWorks object from a Dispatch application (Visual Basic or C++ Dispatch). Standalone .exe C++ COM applications can use CoCreateInstance. All of the SOLIDWORKS API add-in wizards automatically create the ISldWorks object for you.

Events are implemented with delegates in the Microsoft .NET Framework. See the Overview topic for a list of delegates for this interface.

## Examples

- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)
- [Get Names of Creators of Features (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Creators_of_Features_Examples_CPlusCPlus_COM.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Manage Drawing Document Line Styles (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_CSharp.htm)
- [Manage Drawing Document Line Styles (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_VBNET.htm)
- [Manage Drawing Document Line Styles (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_VB.htm)

## See Also

- `IAssemblyDoc`
- `IDrawingDoc`
- `IModelDoc2`
- `IModelDocExtension`
- `IPartDoc`
