---
type: method
interface: IView
member: InsertBomTable3
returns: BomTableAnnotation
docset: sldworksapi
deprecated: true
since_version: 2010 SP0
categories: [drawings, ui]
---

# IView.InsertBomTable3

Obsolete. Superseded by IView::InsertBomTable4.

## Signature

```csharp
BomTableAnnotation InsertBomTable3(System.Boolean UseAnchorPoint, System.Double X, System.Double Y, System.Int32 AnchorType, System.Int32 BomType, System.String Configuration, System.String TableTemplate, System.Boolean Hidden)
```

## Parameters

- `UseAnchorPoint` (System.Boolean): If true and the appropriate sheet format anchor point exists, then insert table at this point; if false, then use the values specified for the X and Y arguments as the insertion point
- `X` (System.Double): X coordinate for the placement of the BOM table
- `Y` (System.Double): Y coordinate for the placement of the BOM table
- `AnchorType` (System.Int32): Anchor type as defined by swBomConfigurationAnchorType_e
- `BomType` (System.Int32): Type of BOM table as defined by swBomType_e
- `Configuration` (System.String): Name of the configuration for this BOM table (see Remarks)
- `TableTemplate` (System.String): Path and filename of the template that you want to use that corresponds to this type of table (see Remarks)
- `Hidden` (System.Boolean): True to hide the BOM table, false to show it

## Return Value

BOM table annotation

## Remarks

If BomType is swBomType_TopLevelOnly, then do not specify Configuration. Instead, use IBomFeature::GetConfigurations or IBomFeature::IGetConfigurations and IBomFeature::SetConfigurations or IBomFeature::ISetConfigurations to work with configurations in BOM tables.

If the drawing was created using a configuration other than the Default configuration, then the configuration active at the time the drawing was created is the configuration used in the BOM table when an empty string is specified for the Configuration parameter.

BOM table templates are in the install_dir\lang\<language> folder and have a filename extension of .sldbomtbt. The template and table must be of the same type. For example, you could specify C:\Program Files\SOLIDWORKS\lang\English\bom-standard.sldbomtbt for TableTemplate if you wanted to insert an English-version of the standard BOM table template.

If the BOM table is a parts-only or indented-style BOM and the Configuration specified is invalid, then the BOM is not created.

NOTE: Use IView::InsertBomTable or IView::IInsertBomTable to insert a BOM using Microsoft Excel.

## Availability

SOLIDWORKS 2010 FCS, Revision 18.0

## See Also

- `IView.GetKeepLinkedToBOM`
- `IView.GetKeepLinkedToBOMName`
- `IView.SetKeepLinkedToBOM`
- `IModelDocExtension.InsertBomTable2`
