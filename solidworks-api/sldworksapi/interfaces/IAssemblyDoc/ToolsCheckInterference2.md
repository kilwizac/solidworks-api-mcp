---
type: method
interface: IAssemblyDoc
member: ToolsCheckInterference2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ToolsCheckInterference2

Checks for interference between parts in this assembly.

## Signature

```csharp
void ToolsCheckInterference2(System.Int32 NumComponents, System.Object LpComponents, System.Boolean CoincidentInterference, out System.Object PComp, out System.Object PFace)
```

## Parameters

- `NumComponents` (System.Int32): Number of components to check
- `LpComponents` (System.Object): Array of components being checked for interference
- `CoincidentInterference` (System.Boolean): True to treat coincident entities as interference, false to not
- `PComp` (System.Object): Array of components where interferences have been found
- `PFace` (System.Object): Array of faces where interferences have been found

## Remarks

This method returns:
- an empty array of faces for components that have coincident faces that touch.
- an array of components for components that touch.

For each face that intersects, there is a corresponding component.

NOTE: The obsolete method, IAssemblyDoc::ToolsCheckInterference, displays the Interference Detection PropertyManager, but this method does not.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Check Interference (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Interference_using_AssemblyDoc_ToolsCheckInterference2_Example_VB.htm)

## See Also

- `IAssemblyDoc.IToolsCheckInterference3`
- `IInterferenceDetectionMgr`
- `IInterference`
- `IModeler.ICheckInterferenceCount3`
- `IModeler.ICheckInterference3`
- `IModeler.CheckInterference3`
