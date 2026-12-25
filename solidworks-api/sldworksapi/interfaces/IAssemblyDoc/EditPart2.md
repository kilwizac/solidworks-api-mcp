---
type: method
interface: IAssemblyDoc
member: EditPart2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [assemblies, core, parts, ui]
---

# IAssemblyDoc.EditPart2

Edits the selected part within the context of an assembly.

## Signature

```csharp
System.Int32 EditPart2(System.Boolean Silent, System.Boolean AllowReadOnly, ref System.Int32 Information)
```

## Parameters

- `Silent` (System.Boolean): True to suppress messages to user, false to not
- `AllowReadOnly` (System.Boolean): True to allow editing of read-only parts, false to not
- `Information` (System.Int32): Status as defined in swEditPartCommandStatus_e

## Return Value

swEditPartSuccessful if successful

## Remarks

This method allows you to control the display of dialog boxes and edit a read-only document. To return to editing the assembly, use IAssemblyDoc::EditAssembly.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Create Plane thru 3 Points In-context (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plane_Thru_3_Points_In-context_Example_VB.htm)
- [Suppress Component Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Suppress_Component_Feature_Example_CSharp.htm)
- [Suppress Component Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Suppress_Component_Feature_Example_VBNET.htm)
- [Suppress Component Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Suppress_Component_Feature_Example_VB.htm)
- [Insert Cavity (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cavity_Example_CSharp.htm)
- [Insert Cavity (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cavity_Example_VBNET.htm)
- [Insert Cavity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cavity_Example_VB.htm)
