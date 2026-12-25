---
type: method
interface: IView
member: InsertBomTable2
returns: BomTableAnnotation
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [drawings, ui]
---

# IView.InsertBomTable2

Obsolete. Superseded by IView::InsertBomTable3.

## Signature

```csharp
BomTableAnnotation InsertBomTable2(System.Boolean UseAnchorPoint, System.Double X, System.Double Y, System.Int32 AnchorType, System.Int32 BomType, System.String Configuration, System.String TableTemplate)
```

## Parameters

- `UseAnchorPoint` (System.Boolean): If true and the appropriate sheet format anchor point exists, then insert table at this point; if false, then use the values specified for the X and Y arguments as the insertion point
- `X` (System.Double): X coordinate for the placement of the BOM table
- `Y` (System.Double): Y coordinate for the placement of the BOM table
- `AnchorType` (System.Int32): Anchor type as defined by swBomConfigurationAnchorType_e
- `BomType` (System.Int32): Type of BOM table as defined by swBomType_e
- `Configuration` (System.String): Name of the configuration for this BOM table (see Remarks)
- `TableTemplate` (System.String): Path and filename of the template that you want to use that corresponds to this type of table (see Remarks)

## Return Value

BOM table annotation

## Remarks

If BomType is swBomType_TopLevelOnly, then do not specify Configuration. Instead, use IBomFeature::GetConfigurations or IBomFeature::IGetConfigurations and IBomFeature::SetConfigurations or IBomFeature::ISetConfigurations to work with configurations in BOM tables.

If the drawing was created using a configuration other than the Default configuration, then the configuration active at the time the drawing was created is the configuration used in the BOM table when an empty string is specified for the Configuration parameter.

By default, the BOM table templates are in the install_dir\lang\<language> folder and have a filename extension of .sldbomtbt. The template and table must be of the same type. For example, you could specify C:\Program Files\SOLIDWORKS\lang\English\bom-standard.sldbomtbt for TableTemplate if you wanted to insert an English-version of the standard BOM table template.

If the BOM table is a parts-only or indented-style BOM and the Configuration specified is invalid, then the BOM is not created.

NOTE: Use IView::InsertBomTable or IView::IInsertBomTable to insert a BOM using Microsoft Excel.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Insert BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_Example_CSharp.htm)
- [Insert BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_Example_VBNET.htm)
- [Insert Bom Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_Example_VB.htm)

## See Also

- `IView.GetKeepLinkedToBOM`
- `IView.GetKeepLinkedToBOMName`
- `IView.SetKeepLinkedToBOM`
