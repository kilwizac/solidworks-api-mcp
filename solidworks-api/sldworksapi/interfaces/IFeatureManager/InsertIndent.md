---
type: method
interface: IFeatureManager
member: InsertIndent
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFeatureManager.InsertIndent

Inserts an indent feature using a selected target body and tool body regions.

## Signature

```csharp
Feature InsertIndent(System.Double Thickness, System.Double Clearance, System.Boolean Exclude, System.Boolean ClrDir, System.Boolean Cut, System.Boolean CutDir)
```

## Parameters

- `Thickness` (System.Double): Thickness of the indent feature
- `Clearance` (System.Double): Distance between the tool body and target body (see Remarks)
- `Exclude` (System.Boolean): True to exclude the selections, false to include the selections
- `ClrDir` (System.Boolean): True to leave the direction of clearance as is, false to reverse the direction of the clearance
- `Cut` (System.Boolean): True to cut the target body, false to not
- `CutDir` (System.Boolean): True to reverse the direction of the cut if the tool body is a surface, false to not

## Return Value

Feature

## Remarks

Prior to calling this method, you must have selected the target body and tool body regions, using these selection marks:
- Target body = 1
- Tool body region = 4

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Indent Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_CSharp.htm)
- [Insert Indent Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_VBNET.htm)
- [Insert Indent Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_VB.htm)

## See Also

- `IIndentFeatureData`
