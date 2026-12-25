---
type: method
interface: IModelDocExtension
member: InsertBomTable4
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2024 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertBomTable4

Inserts a bill of materials (BOM) table in a part or assembly document.

## Signature

```csharp
System.Object InsertBomTable4(System.String TemplateName, System.Int32 X, System.Int32 Y, System.Int32 BomType, System.String ConfigurationName, System.Boolean Hidden, System.Int32 IndentedNumberingType, System.Boolean DetailedCutList, System.Boolean DissolvePartLevelRows)
```

## Parameters

- `TemplateName` (System.String): Path and name of BOM table template (see Remarks)
- `X` (System.Int32): X coordinate for the placement of the BOM table
- `Y` (System.Int32): Y coordinate for the placement of the BOM table
- `BomType` (System.Int32): Type of BOM table as defined by swBomType_e
- `ConfigurationName` (System.String): Name of the configuration for this BOM table (see Remarks)
- `Hidden` (System.Boolean): True to hide the BOM table, false to show it
- `IndentedNumberingType` (System.Int32): Type of numbering as defined by swNumberingType_e; valid only if BomType = swBomType_e.swBomType_Indented
- `DetailedCutList` (System.Boolean): True to show the detailed cut list, false to not
- `DissolvePartLevelRows` (System.Boolean): True to dissolve part level rows, false to not; valid only if DetailedCutList is true

## Return Value

BOM table annotation

## Remarks

The system does not default to the Default configuration when you specify an empty string for Configuration. You must specify the configuration.

BOM table templates are in the <SOLIDWORKS_install_dir>\lang\<language> folder and have a filename extension of .sldbomtbt. The template and table must be of the same type. For example, you could specify C:\Program Files\SOLIDWORKS\lang\English\bom-standard.sldbomtbt for TemplateName if you wanted to insert an English-version of the standard BOM table template.

If the BOM table is a parts-only or indented-style BOM and ConfigurationName is invalid, then the BOM is not created.

## Availability

SOLIDWORKS 2024 FCS, Revision Number 32

## Examples

- [Insert and Show BOM Table in Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_in_Assembly_Example_VB.htm)
- [Insert and Show BOM Table in Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_in_Assembly_Example_VBNET.htm)
- [Insert and Show BOM Table in Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_in_Assembly_Example_CSharp.htm)

## See Also

- `IView.InsertBomTable5`
- `IModelDocExtension.InsertGeneralTableAnnotation`
- `IBomFeature.DissolvePartLevelRows`
