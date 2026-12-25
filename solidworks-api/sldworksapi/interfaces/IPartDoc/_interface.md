---
type: interface
interface: IPartDoc
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc

Provides access to functions that perform operations on parts in part documents.

## Remarks

This interface provides functions that allow you to:
- create bodies and features.
- perform suppress operations.
- obtain part extents and tessellation.
- locate entities by name.

The SOLIDWORKS API also has functions that are common to all document types. For example, determining the file name associated with a document would be a common operation. To expose common document-level functions, the SOLIDWORKS API uses the IModelDoc2 object.

Events are implemented with delegates in the Microsoft .NET Framework. See the Overview topic for a list of delegates for this interface.

## Examples

- [Get Sketches (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketches_Example_CPlusPlus_COM.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Create Imported Surface Body From Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Surface_Body_from_Sketch_Example_CSharp.htm)
- [Get Differences Between Parts (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Differences_Between_Parts_Example_VB.htm)
- [Import Step File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_CSharp.htm)
- [Import Step File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_VBNET.htm)
- [Import Step File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_VB.htm)

## Accessors

- `IBeltChainFeatureData.AccessBeltPart`
