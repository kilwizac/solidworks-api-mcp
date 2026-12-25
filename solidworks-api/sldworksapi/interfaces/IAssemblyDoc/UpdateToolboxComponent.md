---
type: method
interface: IAssemblyDoc
member: UpdateToolboxComponent
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.UpdateToolboxComponent

Updates SOLIDWORKS Toolbox components in the specified assembly level using the current information in Toolbox settings.

## Signature

```csharp
System.Int32 UpdateToolboxComponent(System.Int32 AssemblyLevelToUpdate)
```

## Parameters

- `AssemblyLevelToUpdate` (System.Int32): Level in which to update SOLIDWORKS Toolbox components as defined in swAssemblyLevelToUpdate_e

## Return Value

Status of updating the SOLIDWORKS Toolbox components as defined in swAssemblyUpdateToolboxComponentStatus_e

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Update All Toolbox Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_All_Toolbox_Components_Example_CSharp.htm)
- [Update All Toolbox Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_All_Toolbox_Components_Example_VBNET.htm)
- [Update All Toolbox Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_All_Toolbox_Components_Example_VB.htm)
