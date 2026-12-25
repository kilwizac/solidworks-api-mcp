---
type: interface
interface: IAdvancedSelectionCriteria
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [assemblies, selections]
---

# IAdvancedSelectionCriteria

Allows access to advanced component selection criteria for an assembly.

## Remarks

This interface represents functionality in the Advanced Component Selection dialog that appears when you click Standard toolbar > Advanced Select.

As of SOLIDWORKS 2021, you can save criteria only in XML format. You can now load either *.xml queries or *.sqy legacy queries.

For more information, see the Assemblies > Basic Component Operations > Selecting Components > Advanced Component Selection topic in the SOLIDWORKS Design user-interface help.

## Examples

- [Select Assembly Components Using Advanced Selection Criteria (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Assembly_Components_Using_Advanced_Selection_Criteria_Example_VBNET.htm)
- [Select Assembly Components Using Advanced Selection Criteria (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Assembly_Components_Using_Advanced_Selection_Criteria_Example_CSharp.htm)
- [Example on the help page of IAdvancedSelectionCriteria](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedSelectionCriteria.html)

## Accessors

- `IAssemblyDoc.GetAdvancedSelection`
