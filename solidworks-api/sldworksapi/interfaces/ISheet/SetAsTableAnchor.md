---
type: method
interface: ISheet
member: SetAsTableAnchor
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [drawings]
---

# ISheet.SetAsTableAnchor

Sets the anchor for the specified table at a selected point in the sheet format.

## Signature

```csharp
System.Object SetAsTableAnchor(System.Int32 TableType)
```

## Parameters

- `TableType` (System.Int32): Table for which an anchor is required as defined in swTableAnnotationType_e

## Return Value

ITableAnchor

## Remarks

Before calling this method, you must call:
1. IDrawingDoc::EditTemplate to edit the sheet format.
2. IModelDoc2::EditSketch to create a sketch.
3. ISketchManager::CreatePoint to create a sketch point where to position the table anchor.

If an anchor already exists for the table, then this method moves the anchor of that table to the selected position.

After calling this method you must call:
1. IDrawingDoc::EditSheet
2. IModelDoc2::EditSketch
3. IModelDoc2::ForceRebuild3

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Set Table Anchors in Sheet Formats (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Table_Anchors_Example_VB.htm)
- [Set Table Anchors in Sheet Formats (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Table_Anchors_Example_VBNET.htm)
- [Set Table Anchors in Sheet Formats (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Table_Anchors_Example_CSharp.htm)

## See Also

- `ISheet.TableAnchor`
